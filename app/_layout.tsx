import React from 'react';
import {Stack} from 'expo-router';


const Layout =() => (
  <Stack>
    <Stack.Screen name='index' options={{ title: 'Lab 8 Assignment' }}  />
  </Stack>
);

export default Layout;
