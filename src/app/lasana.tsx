import { router } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

/*
  Arreglos para almacenar la información de la receta.
  De esta forma podemos recorrerlos con map() y evitar
  escribir muchos Text repetidos.
*/
const ingredientes = [
    '12 láminas de lasaña',
    '300 g de carne molida',
    '250 g de tomate',
    '1 cebolla',
    '1 zanahoria',
    '70 g de queso parmesano',
    '500 ml de leche',
    '50 g de mantequilla',
    '50 g de harina',
    'Sal y pimienta al gusto',
];

const procedimiento = [
    'Preparar un refrito con cebolla y zanahoria.',
    'Agregar la carne y cocinar hasta dorar.',
    'Añadir tomate y cocinar la salsa.',
    'Preparar la bechamel con mantequilla, harina y leche.',
    'Cocinar las láminas de lasaña.',
    'Armar capas de pasta, salsa y bechamel.',
    'Agregar queso parmesano entre capas.',
    'Hornear a 180°C durante 30 minutos.',
    'Dejar reposar y servir.',
];

/*
  Pantalla de detalle de la receta.
  Cada receta tiene la misma estructura:
  imagen, ingredientes, preparación y botón volver.
*/
export default function LasanaScreen() {
    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={{ paddingBottom: 20 }}
        >
            {/* Imagen principal de la receta */}
            <Pressable
                style={({ pressed }) => ({
                    opacity: pressed ? 0.8 : 1,
                })}
            >
                <Image
                    source={require('../assets/images/lasana.jpg')}
                    style={styles.imagen}
                />
            </Pressable>

            {/* Nombre de la receta */}
            <Text style={styles.titulo}>
                Lasaña
            </Text>

            {/* Tarjeta de ingredientes */}
            <View style={styles.tarjeta}>
                <Text style={styles.subtitulo}>
                    Ingredientes
                </Text>

                {ingredientes.map((ingrediente, index) => (
                    <Text
                        key={index}
                        style={styles.ingrediente}
                    >
                        • {ingrediente}
                    </Text>
                ))}
            </View>

            {/* Tarjeta de preparación */}
            <View style={styles.tarjeta}>
                <Text style={styles.subtitulo}>
                    Preparación
                </Text>

                {procedimiento.map((paso, index) => (
                    <Text
                        key={index}
                        style={styles.paso}
                    >
                        {index + 1}. {paso}
                    </Text>
                ))}
            </View>

            {/* Regresa a la pantalla anterior */}
            <Pressable
                style={styles.boton}
                onPress={() => router.back()}
            >
                <Text style={styles.botonTexto}>
                    Volver
                </Text>
            </Pressable>
        </ScrollView>
    );
}

/*
  StyleSheet permite centralizar todos los estilos.
  Es más limpio que escribir estilos inline.
*/
const styles = StyleSheet.create({
    container: {
        backgroundColor: '#F5F5F5',
        flex: 1,
    },

    imagen: {
        width: '100%',
        height: 250,
    },

    titulo: {
        fontSize: 30,
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: 20,
        marginBottom: 10,
    },

    tarjeta: {
        backgroundColor: 'white',
        margin: 15,
        padding: 20,
        borderRadius: 20,
    },

    subtitulo: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 10,
    },

    ingrediente: {
        fontSize: 16,
        marginBottom: 6,
    },

    paso: {
        fontSize: 16,
        marginBottom: 10,
        lineHeight: 24,
    },

    boton: {
        backgroundColor: '#007AFF',
        marginHorizontal: 15,
        marginBottom: 20,
        padding: 15,
        borderRadius: 12,
    },

    botonTexto: {
        color: 'white',
        textAlign: 'center',
        fontSize: 16,
        fontWeight: 'bold',
    },
});