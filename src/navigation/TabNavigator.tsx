import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import ExploreScreen from '@/app/explore';
import StackNavigator from './StackNavigator';

export type TabParamList = {
  Home: undefined;
  About: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#E53935',
        tabBarInactiveTintColor: '#777777',
      }}
    >
      <Tab.Screen
        name="Home"
        component={StackNavigator}
        options={{
          title: 'Home',
        }}
      />

      <Tab.Screen
        name="About"
        component={ExploreScreen}
        options={{
          title: 'About',
        }}
      />
    </Tab.Navigator>
  );
}