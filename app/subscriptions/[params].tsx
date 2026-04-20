import {Text, View} from "react-native";
import {Link, useLocalSearchParams} from "expo-router";

const SubscriptionDetails = () => {

    const { params } = useLocalSearchParams<{params: string}>()

    return(
        <View>
            <Text>SubscriptionDetails: {params}</Text>
            <Link href="/">Go Back</Link>
        </View>
    )
}

export default SubscriptionDetails;