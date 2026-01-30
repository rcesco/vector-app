import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LoginScreen } from '../screens/LoginScreen';
import { EPIRequestScreen } from '../screens/EPIRequestScreen';
import { EPIListScreen } from '../screens/EPIListScreen';
import { EPISignatureScreen } from '../screens/EPISignatureScreen';
import { BottomTabNavigator } from './BottomTabNavigator';

export type RootStackParamList = {
  Login: undefined;
  MainTabs: undefined;
  EPIRequest: undefined;
  EPIList: undefined;
  EPISignature: { requestId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isLoggedIn ? (
          <Stack.Screen name="Login">
            {() => <LoginScreen onLogin={() => setIsLoggedIn(true)} />}
          </Stack.Screen>
        ) : (
          <>
            <Stack.Screen name="MainTabs">
              {() => <BottomTabNavigator onLogout={() => setIsLoggedIn(false)} />}
            </Stack.Screen>
            <Stack.Screen name="EPIRequest">
              {({ navigation }) => (
                <EPIRequestScreen onGoBack={() => navigation.goBack()} />
              )}
            </Stack.Screen>
            <Stack.Screen name="EPIList">
              {({ navigation }) => (
                <EPIListScreen
                  onGoBack={() => navigation.goBack()}
                  onOpenSignature={(requestId: string) =>
                    navigation.navigate('EPISignature', { requestId })
                  }
                />
              )}
            </Stack.Screen>
            <Stack.Screen name="EPISignature">
              {({ navigation, route }) => (
                <EPISignatureScreen
                  requestId={(route.params as { requestId: string }).requestId}
                  onGoBack={() => navigation.goBack()}
                />
              )}
            </Stack.Screen>
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
