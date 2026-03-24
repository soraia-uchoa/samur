import { createDrawerNavigator } from "@react-navigation/drawer";
import Home2 from "../pages/Home2";

const Drawer = createDrawerNavigator();


export default function Pages() {
    const usuario = TabRouter.params?.usuario;
    return(
    <Drawer.Navigator>
        <Drawer.Screen
            name="Home"
            component={Home}
            initialParams={{ usuario: usuario}}
        />
    </Drawer.Navigator>
    )
   
}