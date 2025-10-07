import {Image, ScrollView, StyleSheet, View} from 'react-native';
import {changeIcon, getIcon} from 'react-native-change-icon';
import {Button, PaperProvider, Text} from 'react-native-paper';
import {SafeAreaView} from 'react-native-safe-area-context';
import {SIZE} from '../constants/sizes';
import Components from './Components';
import {useThemeContext} from './context/ThemeContext';
import {generalStorage} from './storage/mmkv/general';
import {useEffect, useState} from 'react';

const iconMapper = {
  Blue: require('./assets/bootsplash/logo_blue.png'),
  Red: require('./assets/bootsplash/logo_red.png'),
};

function StickHeader() {
  const {setTheme} = useThemeContext();

  const [icon, setIcon] = useState('Red');

  async function syncIcon() {
    const tempIcon = await getIcon();
    setIcon(tempIcon);
  }

  useEffect(() => {
    syncIcon();
  }, []);

  function changeToBlueTheme() {
    setTheme(prevTheme => {
      const newTheme = {
        ...prevTheme,
        colors: {
          ...prevTheme.colors,
          primary: '#0000ff',
        },
      };

      generalStorage.set('theme', JSON.stringify(newTheme));

      return newTheme;
    });

    setIcon('Blue');
    changeIcon('Blue');
  }

  function changeToRedTheme() {
    setTheme(prevTheme => {
      const newTheme = {
        ...prevTheme,
        colors: {
          ...prevTheme.colors,
          primary: '#ff0000',
        },
      };

      generalStorage.set('theme', JSON.stringify(newTheme));

      return newTheme;
    });
    setIcon('Red');
    changeIcon('Red');
  }

  return (
    <View style={styled.container}>
      <Text variant="titleLarge">Selecione o tema</Text>

      <Button mode="contained" onPress={changeToBlueTheme}>
        Tema Azul
      </Button>

      <Button mode="contained" onPress={changeToRedTheme}>
        Tema Vermelho
      </Button>

      <Image
        source={iconMapper[icon]}
        style={{height: 20, width: 20, alignSelf: 'center'}}
      />
    </View>
  );
}

function Main() {
  const {theme} = useThemeContext();

  return (
    <PaperProvider theme={theme}>
      <SafeAreaView style={styled.container} edges={['top']}>
        <ScrollView stickyHeaderIndices={[0]}>
          <StickHeader />
          <Components />
        </ScrollView>
      </SafeAreaView>
    </PaperProvider>
  );
}

const styled = StyleSheet.create({
  container: {
    display: 'flex',
    flex: 1,
    backgroundColor: '#fff',
    gap: SIZE.md,
    paddingVertical: SIZE.sm,
    paddingHorizontal: SIZE.sm,
  },
});

export default Main;
