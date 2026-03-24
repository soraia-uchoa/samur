import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createDrawerNavigator } from "@react-navigation/drawer";


//Importar tela 
import Login from './src/pages/login';
import Home from './src/pages/Home2';
import Pages from "./src/pages/components";

//Definir a criação do modo de navegação principal por meio de pilhas
const Stack = createNativeStackNavigator();
const Tab =  createBottomTabNavigator();
const Drawer = createDrawerNavigator();

export default function App () {
  return (
    //NavigationContainer será o cerebro da navegação
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
        name="Login"
        component={Login}
        options={{
          title:'Tela de login',
          headerShown: true
        }}
        />
        <Stack.Screen
        name="Home"
        component={Home}
        />
      </Stack.Navigator>
    </NavigationContainer>
  )
}