import {Tabs} from "expo-router";
import { tabs } from "@/constants/data";
import {View} from "react-native";
import clsx from "clsx";
import {Image} from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {colors, components} from "@/constants/theme";

const tabBar = components.tabBar;

const TabLayout = () => {
    const insets = useSafeAreaInsets();
    const TabIcon = ({focused , icon}: TabIconProps) => {
        console.log(icon, focused);
        return (
            <View className="tabs-icon">
                <View className={`tabs-pill ${focused ? "tabs-active" : ""}`}>
                    <Image
                         source={icon}
                         className="tabs-glyph"
                        />
                </View>
            </View>
        )
    }
    return (
        <Tabs screenOptions={{
            headerShown: false,
            tabBarShowLabel: false,
            tabBarStyle: {
                borderTopWidth: 0,
                position: "absolute",
                bottom: Math.max(insets.bottom, tabBar.horizontalInset),
                height: tabBar.height,
                marginHorizontal: tabBar.horizontalInset,
                borderRadius: tabBar.radius,
                backgroundColor: colors.primary
            },
            tabBarItemStyle: {
                paddingVertical: tabBar.height / 2 - tabBar .iconFrame/1.6
            },
            tabBarIconStyle: {
                width: tabBar.iconFrame,
                height: tabBar.iconFrame,
                alignItems: "center",
            }
        }}>
            {tabs.map((tab, index) => (
                <Tabs.Screen
                    key={tab.title}
                    name={tab.name}
                    options={{
                        title: tab.title,
                        tabBarIcon: ({focused}) => (
                            <TabIcon focused={focused} icon={tab.icon}/>
                        )
                    }}
                />
            ))}
       </Tabs>
    )
}

export default TabLayout;