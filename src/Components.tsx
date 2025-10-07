import {StyleSheet, View} from 'react-native';
import {
  Button,
  Checkbox,
  Divider,
  RadioButton,
  Switch,
  Text,
} from 'react-native-paper';
import {SIZE} from '../constants/sizes';
import {useToggle} from './hooks/useToggle';

const styled = StyleSheet.create({
  container: {
    gap: SIZE.lg,
  },
});

function Components() {
  const {isOn: isSwitchOn, toggleIsOn: toggleSwitchOn} = useToggle(true);
  const {isOn: isChekboxChecked, toggleIsOn: toggleIsChekboxChecked} =
    useToggle(true);

  return (
    <View style={styled.container}>
      <Text variant="titleMedium">Componentes</Text>

      <Text variant="titleSmall">Botões</Text>
      <Divider />

      <Button mode="contained">Botão contained</Button>
      <Button mode="outlined">Botão outlined</Button>
      <Button mode="text">Botão texto</Button>

      <Text variant="titleSmall">Checkbox</Text>
      <Divider />

      <Checkbox
        status={isChekboxChecked ? 'checked' : 'unchecked'}
        onPress={toggleIsChekboxChecked}
      />

      <Text variant="titleSmall">Switch</Text>
      <Divider />

      <Switch value={isSwitchOn} onValueChange={toggleSwitchOn} />

      <Text variant="titleSmall">RadioButton</Text>
      <Divider />

      <RadioButton value="first" status={'checked'} />
      <RadioButton value="second" status={'unchecked'} />
    </View>
  );
}

export default Components;
