import React, {createContext, useState, useEffect, ReactNode} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {User, AuthContextType} from '../types';

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = '@user_auth';

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({children}) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    // Check if user is already logged in
    loadStoredAuth();
  }, []);

  const loadStoredAuth = async () => {
    try {
      const storedUser = await AsyncStorage.getItem(STORAGE_KEY);
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Error loading stored auth:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string): Promise<void> => {
    return new Promise((resolve, reject) => {
      // Simulate API call - In a real app, this would be an API request
      setTimeout(async () => {
        try {
          // Check if user exists in storage (simulating database check)
          const storedUsers = await AsyncStorage.getItem('@users_data');
          const users = storedUsers ? JSON.parse(storedUsers) : [];

          const foundUser = users.find(
            (u: User & {password: string}) =>
              u.email === email && u.password === password,
          );

          if (foundUser) {
            const userData: User = {
              name: foundUser.name,
              email: foundUser.email,
            };
            setUser(userData);
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
            resolve();
          } else {
            reject(new Error('Invalid email or password'));
          }
        } catch (error) {
          reject(error);
        }
      }, 500);
    });
  };

  const signup = async (
    name: string,
    email: string,
    password: string,
  ): Promise<void> => {
    return new Promise((resolve, reject) => {
      // Simulate API call
      setTimeout(async () => {
        try {
          // Get existing users
          const storedUsers = await AsyncStorage.getItem('@users_data');
          const users = storedUsers ? JSON.parse(storedUsers) : [];

          // Check if user already exists
          const userExists = users.some(
            (u: User & {password: string}) => u.email === email,
          );

          if (userExists) {
            reject(new Error('User with this email already exists'));
            return;
          }

          // Create new user
          const newUser: User & {password: string} = {
            name,
            email,
            password,
          };
          users.push(newUser);
          await AsyncStorage.setItem('@users_data', JSON.stringify(users));

          // Automatically log in the new user
          const userData: User = {
            name,
            email,
          };
          setUser(userData);
          await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
          resolve();
        } catch (error) {
          reject(error);
        }
      }, 500);
    });
  };

  const logout = async (): Promise<void> => {
    try {
      setUser(null);
      await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Error logging out:', error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{user, login, signup, logout, isLoading}}>
      {children}
    </AuthContext.Provider>
  );
};

