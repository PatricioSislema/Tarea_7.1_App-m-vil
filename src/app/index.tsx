import RecetaTarjeta from '@/components/recetaTarjeta';
import { ScrollView, StyleSheet, Text } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      {/* Título principal de la aplicación */}
      <Text style={styles.titulo}>
        🍽️ Recetas de Cocina
      </Text>

      {/* Tarjeta de Encebollado */}
      <RecetaTarjeta
        titulo="Encebollado"
        descripcion="Un delicioso plato ecuatoriano a base de pescado, yuca y cebolla."
        imagen={require('../assets/images/encebollado.jpg')}
        ruta="/encebollado"
      />

      {/* Tarjeta de Lasaña */}
      <RecetaTarjeta
        titulo="Lasaña"
        descripcion="Una clásica receta italiana con capas de pasta, carne y queso."
        imagen={require('../assets/images/lasana.jpg')}
        ruta="/lasana"
      />

      {/* Tarjeta de Arroz con Pollo */}
      <RecetaTarjeta
        titulo="Arroz con Pollo"
        descripcion="Arroz preparado con pollo, vegetales y especias."
        imagen={require('../assets/images/arroz.jpg')}
        ruta="/arroz"
      />

      {/* Tarjeta de Ceviche */}
      <RecetaTarjeta
        titulo="Ceviche de Camarón"
        descripcion="Un refrescante plato ecuatoriano preparado con camarones y limón."
        imagen={require('../assets/images/ceviche.jpg')}
        ruta="/ceviche"
      />
    </ScrollView>
  );
}

/*
  Estilos de la pantalla principal.
  Aquí definimos colores, tamaños y márgenes
  para mantener el código organizado.
*/
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F5F5F5',
    flex: 1,
  },

  content: {
    paddingVertical: 20,
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
});