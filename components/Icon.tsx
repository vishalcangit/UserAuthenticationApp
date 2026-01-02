import React from 'react';
import {Text, StyleSheet} from 'react-native';

interface IconProps {
  name: string;
  size?: number;
  color?: string;
  style?: any;
}

const iconMap: {[key: string]: string} = {
  // Authentication
  lock: '🔒',
  'lock-outline': '🔐',
  login: '→',
  logout: '←',
  'person-add': '👤',
  person: '👤',
  
  // Communication
  email: '✉',
  
  // Visibility
  visibility: '👁',
  'visibility-off': '👁‍🗨',
  
  // Status
  'error-outline': '⚠',
  check: '✓',
  close: '✕',
  
  // Navigation
  arrow_back: '←',
  arrow_forward: '→',
  home: '🏠',
};

const Icon: React.FC<IconProps> = ({name, size = 20, color = '#000', style}) => {
  const iconChar = iconMap[name] || '?';
  
  return (
    <Text
      style={[
        styles.icon,
        {
          fontSize: size,
          color: color,
        },
        style,
      ]}>
      {iconChar}
    </Text>
  );
};

const styles = StyleSheet.create({
  icon: {
    textAlign: 'center',
  },
});

export default Icon;

