import { Image, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    
    <View style={estilos.container}>
      <View style={estilos.caixa}>
        <Image style={estilos.icon} source={require("../assets/images/aranha.png")}/>
      <Text style={estilos.botao}>Página Principal</Text>
      <Text style={estilos.botao}>loja</Text>
      <Text style={estilos.botao}>Sobre Nós</Text>
      <Text style={estilos.botao}>Contato</Text>
    </View>

    <View style={estilos.conteudo}>
    <View style={estilos.teste}>
      <Text style={estilos.botao}> Menu </Text>
      <Text style={estilos.botao}>Item 1</Text>
      <Text style={estilos.botao}>Item 2</Text>
    </View>
    <View style={estilos.texto}>
      <Text>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati magnam architecto laborum? Eos quo excepturi porro sit, est assumenda, placeat quisquam perspiciatis architecto fuga at officiis necessitatibus rem similique neque. Lorem ipsum dolor sit, amet consectetur adipisicing elit. Blanditiis fugit illo, at explicabo eum quidem animi ad aliquam id aperiam, perspiciatis quod consequatur similique et! Ab non ipsa quis delectus? Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum aut inventore quas porro sint incidunt, fugiat, eligendi minus quod provident vero in vitae odio quasi minima saepe nostrum harum alias! Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptates voluptatibus, praesentium voluptas ullam ipsum consectetur non quod numquam nobis pariatur. Sunt labore est voluptatum neque tempora modi illo eum veritatis!Lorem Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis numquam perspiciatis, illum corrupti eius nobis, quasi et reiciendis aperiam tempora, perferendis ipsam temporibus provident nesciunt sint earum vel quidem sed. Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum ratione odit dicta! Modi, saepe atque sint aperiam neque necessitatibus mollitia reiciendis eum vel, sit dolor accusamus? Aut nobis incidunt fugit? Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat cupiditate voluptatem non, suscipit, ex nihil aperiam dolorem ducimus mollitia sequi perferendis, reprehenderit quasi tenetur veniam eum magnam molestiae quisquam. Temporibus.

      </Text>
    </View>
    </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  container:{
    flex:1,
    padding:10,
    backgroundColor:"#d06aff"
  },
  caixa:{
    flexDirection:"row",
    alignItems:"center",
    justifyContent:"space-around",
    height:80,
     borderBottomWidth:2,
  borderBottomColor:"black",
    marginBottom:30,
  },
  teste:{
    width: 120,
  },
  texto:{
    flex:1,
    marginLeft:10,
    borderWidth: 1,
    padding: 10,
    backgroundColor:"#fff",
    borderRadius:15,
    
  },
  botao:{
    backgroundColor: "#670270",
    color:"white",
    margin:5,
    padding:5,
    borderRadius: 10,
  },
  icon:{
    width:60,
    height:60,
    borderRadius:60,
    borderWidth:1,
    margin:-80,
  },
  conteudo:{
  flexDirection:"row",
  marginTop:50,
},
})
