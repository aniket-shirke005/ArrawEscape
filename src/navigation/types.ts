import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';

export type RootStackParamList = {
  Home: undefined;
  LevelSelect: undefined;
  Game: { levelId: number };
};

export type HomeNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;
export type LevelSelectNavigationProp = NativeStackNavigationProp<RootStackParamList, 'LevelSelect'>;
export type GameNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Game'>;
export type GameRouteProp = RouteProp<RootStackParamList, 'Game'>;
