import { useEffect, useState } from "react";
import { Image, Text, View } from "react-native";

const SplashScreen = () => {

    const [loading, setLoading] = useState(true);
    useEffect(()=> {
        setTimeout(() => {
            setLoading (false);    
        }, 3000);
    }, [])

  


    
  return (
    <View className='flex-1 flex flex-col justify-center items-center'>
        <Image
            source={require("@/assets/images/MA-TYPO-PRO.jpeg")}
            className="h-12 w-1/2 block object-contain"
            />
            <Text className="text-white mt-5 font-meduim text-xl w-1/2 text-center">
                Find Your Dreams Destination with Us.
            </Text>
        
     
    </View>
  );
};

export default SplashScreen