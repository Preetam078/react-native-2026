import "@/global.css"
import { Text, View } from "react-native";
import {Link} from "expo-router";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
import {styled} from "nativewind";

const SafeAreaView = styled(RNSafeAreaView);
export default function App() {
    return (
        <SafeAreaView className="flex-1 p-5 bg-background">
            <Text className="text-xl font-bold text-success">
                Welcome to Nativewind!
            </Text>
            <Link href="/(auth)/sign-in" className="mt-4 rounded bg-primary text-white p-4">Sign in</Link>
            <Link href="/(auth)/sign-up" className="mt-4 rounded bg-primary text-white p-4">Sign up</Link>
            <Link href="/app/subscriptions/spotify" className="mt-4 rounded bg-primary text-white p-4">Spotify</Link>
            <Link href={{
                pathname: "/subscriptions/[params]",
                params: {params:  "claude"}
            }} className="mt-4 rounded bg-primary text-white p-4">Claude</Link>
        </SafeAreaView>
    );
}