import React, {useState} from 'react';
import {Text, View, TextInput, Button} from 'react-native';
import {Picker} from "@react-native-picker/picker";
import {datasource} from "./Data";

const Add = ({navigation}) => {
    const [letter,setLetter] = useState("");
    const [type, setType] = useState("Vowels");
    return (
        <View style={{marginTop:40}}>
            <Text> Letter: </Text>
            <TextInput maxLength={1}
                       style={{borderWidth:1}}
                       onChangeText={(text) => setLetter(text)}
            />
            <Picker onValueChange={(text) => setType(text)}>
                <Picker.Item label="Vowels" value="Vowels" />
                <Picker.Item label="Consonants" value="Consonants" />
            </Picker>
            <Button title='Submit'
            onPress={()=>{
                let item = {key:letter};
                let indexnum =1;
                if (type == 'Vowels'){
                    indexnum = 0;
              }
                datasource[indexnum].data.push(item);
                navigation.navigate("Home")
            }
            }
            />
        </View>
    )
}

export default Add;