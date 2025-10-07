import {useState} from 'react';

export function useToggle(defaultValue = false) {
  const [isOn, setIsOn] = useState(defaultValue);
  const toggleIsOn = () => setIsOn(prev => !prev);

  return {
    isOn,
    setIsOn,
    toggleIsOn,
  };
}
