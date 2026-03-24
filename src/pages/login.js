import { View, Text, StyleSheet, TouchableOpacity, TextInput } from "react-native-web";
import { useState } from 'react';

export default function Login({ navigation }){
    const [user, setUser] = useState("");
    function entrar () {
        if(user === "Aluno"){
            navigation.navigate("Home", {usuario: user});
        }else{
            alert("o usuario está incorreto");
        }
    }
    return(
        <View>
            <Text>Insira o nome de usuario</Text>
            <TextInput
                placeholder='Usuario'
                value={user}
                onChangeText={setUser}
                />

                <TouchableOpacity onPress={entrar}>
                    <Text>Entrar</Text>
                </TouchableOpacity>
        </View>
    )
}