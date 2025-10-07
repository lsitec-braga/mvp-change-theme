import {SafeAreaProvider} from 'react-native-safe-area-context';
import ThemeProvider from './src/context/ThemeContext';
import Main from './src/Main';
import {useEffect, useState} from 'react';
import BootSplash from 'react-native-bootsplash';

function sleep(time = 2000) {
  return new Promise(res => {
    const timeoutId = setTimeout(() => {
      res(timeoutId);
    }, time);
  });
}

function App() {
  useEffect(() => {
    const init = async () => {
      await sleep(1000);
    };

    init().finally(async () => {
      await BootSplash.hide({fade: true});
      console.log('BootSplash has been hidden successfully');
    });
  }, []);

  return (
    <ThemeProvider>
      <SafeAreaProvider>
        <Main />
      </SafeAreaProvider>
    </ThemeProvider>
  );
}

export default App;
