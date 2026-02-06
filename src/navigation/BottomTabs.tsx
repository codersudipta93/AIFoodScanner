// import React from 'react';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import Icon from 'react-native-vector-icons/Ionicons';

// import ScanScreen from '../screens/ScanScreen';
// import HistoryScreen from '../screens/HistoryScreen';
// import InsightsScreen from '../screens/InsightsScreen';
// import MoreScreen from '../screens/MoreScreen';

// import { useTheme } from '../constants/ThemeProvider';

// const Tab = createBottomTabNavigator();

// export default function BottomTabs() {
//   const { colors } = useTheme();

//   return (
//     <Tab.Navigator
//       screenOptions={({ route }) => ({
//         headerShown: false,
//         tabBarActiveTintColor: colors.primary,
//         tabBarInactiveTintColor: colors.textSecondary,
//         tabBarStyle: {
//           backgroundColor: colors.background,
//           borderTopColor: colors.border,
//         },
//         tabBarIcon: ({ color, size }) => {
//           let iconName: string = 'scan-outline';

//           if (route.name === 'Scan') iconName = 'scan-outline';
//           if (route.name === 'History') iconName = 'time-outline';
//           if (route.name === 'Insights') iconName = 'bar-chart-outline';
//           if (route.name === 'More') iconName = 'menu-outline';

//           return <Icon name={iconName} size={size} color={color} />;
//         },
//       })}
//     >
//       <Tab.Screen name="Scan" component={ScanScreen} />
//       <Tab.Screen name="History" component={HistoryScreen} />
//       <Tab.Screen name="Insights" component={InsightsScreen} />
//       <Tab.Screen name="More" component={MoreScreen} />
//     </Tab.Navigator>
//   );
// }


import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import ScanScreen from '../screens/ScanScreen';
import HistoryScreen from '../screens/HistoryScreen';
import InsightsScreen from '../screens/InsightsScreen';
import MoreScreen from '../screens/MoreScreen';

import CustomTabBar from './CustomTabBar';
import FoodScannerScreen from '../screens/FoodScannerScreen';
import DashboardScreen from '../screens/DashboardScreen';

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={props => <CustomTabBar {...props} />}
    >
      {/* <Tab.Screen name="My Goal" component={ScanScreen} />
      <Tab.Screen name="Calculator" component={HistoryScreen} /> */}
      <Tab.Screen name="Insights" component={ScanScreen} />
      <Tab.Screen name="Scan" component={DashboardScreen} />
      <Tab.Screen name="More" component={MoreScreen} />
    </Tab.Navigator>
  );
}
