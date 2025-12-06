import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { auth } from './firebase';
import { signOut } from 'firebase/auth';

interface HomeProps {
    email: string | null;
}

export default function Home({ email }: HomeProps) {
    const handleLogout = async () => {
        try {
            await signOut(auth);
        } catch (error: any) {
            console.error("Error signing out: ", error);
        }
    };

    return (
        <View className="flex-1 bg-gray-900 items-center justify-center p-5">
            <Text className="text-3xl text-white mb-5 font-inter">Welcome!</Text>
            <Text className="text-3xl text-white mb-10 font-inter">{email}</Text>

            <TouchableOpacity
                className="w-full h-12 bg-red-600 rounded-md flex items-center justify-center shadow"
                onPress={handleLogout}
            >
                <Text className="text-white text-lg font-inter">Logout</Text>
            </TouchableOpacity>
        </View>
    );
}
