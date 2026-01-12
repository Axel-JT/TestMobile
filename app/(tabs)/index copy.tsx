import Colors from '@/constants/Colors';
import FontSize from '@/constants/FontSize';
import Spacing from '@/constants/Spacing';
import { Octicons } from '@expo/vector-icons';
import React from "react";
import { Text, TouchableOpacity, View, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const index = () => {



  return (
    <SafeAreaView>
      <View style={{ paddingHorizontal: Spacing * 2 }}>
        <View style={{flexDirection:"row", justifyContent:"space-between"}}>
          <TouchableOpacity
            style={{
              height: Spacing * 5,
              width: Spacing * 5,
              backgroundColor: Colors.lightBackground,
              alignItems:"center",
              justifyContent:"center",
              borderRadius: Spacing * 3,
            }}
            >
            <Octicons name="apps" size={24} color={Colors.black} />
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              height: Spacing * 5,
              width: Spacing * 5,
              backgroundColor: Colors.lightBackground,
              alignItems:"center",
              justifyContent:"center",
              borderRadius: Spacing * 3,
            }}
            >
            <Octicons name="search" size={24} color={Colors.black} />
          </TouchableOpacity>
        </View>
        <View>
            <Text
              style={{
                fontSize: FontSize.xxLarge,
                fontFamily: ["poppins-bold"],
                width: "70%",
              }}
              >
                Find The Perfect Home
                </Text>
                <Text
              style={{
                fontSize: FontSize.small,
                fontFamily: ["poppins-bold"],
                width: "70%",
              }}
              >
                Discover the best home for you
              </Text>
        </View>
      </View>
    </SafeAreaView>

  );
};

export default index