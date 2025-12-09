// แอปพลิเคชันหลัก พร้อม navigation
import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { initDb } from './src/db/database';
import HomeScreen from './src/screens/HomeScreen';
import AddReceiptScreen from './src/screens/AddReceiptScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  // เริ่มต้นฐานข้อมูลเมื่อแอปเปิด
  useEffect(() => {
    initDb();
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false, // ปิด default header เพราะมี header ใน HomeScreen
        }}
      >
        {/* หน้าแสดงรายการรับ/จ่าย */}
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: 'หน้าแรก',
          }}
        />

        {/* หน้าเพิ่มรายการใหม่ */}
        <Stack.Screen
          name="AddReceipt"
          component={AddReceiptScreen}
          options={{
            title: 'เพิ่มรายการ',
            headerShown: true,
            headerBackTitle: 'กลับ',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}