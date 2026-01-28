import { StyleSheet, Text, View, Image } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text 
      style = {styles.Titulo}
      >Heroes & Villians
      </Text>
      <View style = {styles.imagencontenedor}>
        <Image
          style = {styles.imagen}
          source = {require("./assets/imagenes/H&V.png")}
        />
      </View>
      <Text style = {styles.Text}>Heroes & Villians es un álbum dirigido por el producto Metro Boomin
        mismo productor que tiene mucha influencia producto de sus proyectos anteriores donde ha colabora
        do con ártistas importantes cómo Travis Scott,Kanye West, 21 Savage, Young Thug, etc.
        Si revisamos la tracklist notaremos que el autor buscaba hacer de este proyecto el mejor de su carrera
        en aquel entonces, ya que podemos encontrar a los raperos más escuchados de la actuliadad como Travis Scott,
        Young Thug, 21 Savage, Young Nudy, Future, 21 Savage, Migos, etc.
        La temática del álbum gira en torno a la dualidad entre héroes y villanos, explorando las complejidades
        de la moralidad y la identidad a través de las letras y la producción musical.

        Canción favorita del álbum: Trance (feat. Travis Scott & Young Thug)
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101712",
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagencontenedor: {
    height: "35%",
    width: "75%",
    borderRadius: "20%",
    overflow: "hidden",
    marginBottom: 20,
  },
  imagen: {
    width: "100%",
    height: "100%",
  },
  Titulo:{
    fontWeight: "bold",
    color: "white",
    fontSize: 30,
    fontFamily: "Roboto",
    marginBottom: 20,
  },
  Text: {
    color: "white",
    fontSize: 18,
    textAlign: 'justify',
    fontWeight: '200',
    paddingHorizontal: 20,
  }
});
