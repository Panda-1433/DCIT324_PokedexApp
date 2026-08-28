import { Drawer } from 'expo-router/drawer';

export default function DrawerNavigator() {
  return (
    <Drawer>
      <Drawer.Screen
        name="(tabs)"
        options={{
          drawerLabel: 'Home',
          title: 'Home',
        }}
      />

      <Drawer.Screen
        name="settings"
        options={{
          drawerLabel: 'Settings',
          title: 'Settings',
        }}
      />

      <Drawer.Screen
        name="help"
        options={{
          drawerLabel: 'Help and Support',
          title: 'Help and Support',
        }}
      />

      <Drawer.Screen
        name="logout"
        options={{
          drawerLabel: 'Logout',
          title: 'Logout',
        }}
      />
    </Drawer>
  );
}