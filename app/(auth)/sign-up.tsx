import {Text, View} from "react-native";
import {Link} from "expo-router";

const SignUp = () => {
    return (
        <View>
            <Text>SignIn</Text>
            <Link href="/(auth)/sign-in">Login</Link>
        </View>
    )
}

export default SignUp