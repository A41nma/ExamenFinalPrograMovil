import React from "react";
import { View, Text, StyleSheet } from "react-native";
import {Ionicons} from '@expo/vector-icons';

export default function Perfil() {
  return (
    <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 10, backgroundColor: '#f8f8f8'}}>
    <View style={{flex:1 }}>
        <Text style={{fontSize: 16, fontWeight: 'bold', width: '111px', height:'19px', top:'19px', left:'84px'}}>Sadek Hossen</Text>
        <Text style={{fontSize: 10, color: '#6b7280', fontWeight: '500', width: '131px', height: '12px', top: '40px', left: '84px'}}>sadekbranding@gmail.com  
        </Text>
    </View>
     <View style={{width: '40px', height: '40px', top: '15px', left: '263px', borderRadius: '20px', backgroundColor: '#e5e7eb', justifyContent: 'center', alignItems: 'center'}}>
        <Ionicons name="notifications-outline" size={40} color="#374151" />
    </View>
    </View>
   
  );
}