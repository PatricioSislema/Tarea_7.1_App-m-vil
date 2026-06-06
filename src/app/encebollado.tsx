// Importamos las herramientas necesarias:
// router -> para navegar entre pantallas
// Componentes de React Native para construir la interfaz
import { router } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

// Lista de ingredientes de la receta
const ingredientes = [
    '1 kg de atún o pescado',
    '500 g de yuca',
    '1 cebolla colorada',
    '2 tomates',
    '1 pimiento',
    '1/2 taza de cilantro picado',
    '2 limones',
    '2 dientes de ajo',
    '1 cucharadita de comino',
    'Sal y pimienta al gusto',
];

// Lista de pasos para preparar la receta
const procedimiento = [
    'Cocinar el pescado y la yuca con sal y hierbas.',
    'Retirar la yuca cocida y reservar el caldo.',
    'Retirar el pescado y desmenuzarlo.',
    'Preparar un refrito con cebolla, tomate y especias.',
    'Licuar el refrito con un poco de yuca y colarlo.',
    'Mezclar el licuado con el caldo hasta obtener una sopa espesa.',
    'Servir la yuca y el pescado en un plato y agregar el caldo.',
    'Acompañar con chifles, tostado, arroz o pan.',
    'Agregar limón y ají al gusto.',
];

// Componente principal de la pantalla
export default function EncebolladoScreen() {
    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={{ paddingBottom: 20 }}
        >

            {/* Imagen principal de la receta */}
            <Pressable
                style={({ pressed }) => ({
                    transform: [{ scale: pressed ? 1.03 : 1 }],
                })}
            >
                <Image
                    source={require('../assets/images/encebollado.jpg')}
                    style={styles.imagen}
                />
            </Pressable>

            {/* Nombre de la receta */}
            <Text style={styles.titulo}>
                Encebollado
            </Text>

            {/* Tarjeta de ingredientes */}
            <View style={styles.tarjeta}>
                <Text style={styles.subtitulo}>
                    Ingredientes
                </Text>

                {/* Recorremos el arreglo y mostramos cada ingrediente */}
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

                {/* Recorremos el arreglo y mostramos cada paso */}
                {procedimiento.map((paso, index) => (
                    <Text
                        key={index}
                        style={styles.paso}
                    >
                        {index + 1}. {paso}
                    </Text>
                ))}
            </View>

            {/* Botón para regresar a la pantalla principal */}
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

// Aquí centralizamos todos los estilos de la pantalla.
// Esto hace el código más limpio y fácil de mantener.
const styles = StyleSheet.create({

    // Fondo general de la pantalla
    container: {
        backgroundColor: '#F5F5F5',
        flex: 1,
    },

    // Imagen principal
    imagen: {
        width: '100%',
        height: 250,
    },

    // Título de la receta
    titulo: {
        fontSize: 30,
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: 20,
        marginBottom: 10,
    },

    // Tarjetas blancas donde mostramos información
    tarjeta: {
        backgroundColor: 'white',
        margin: 15,
        padding: 20,
        borderRadius: 20,
    },

    // Subtítulos (Ingredientes / Preparación)
    subtitulo: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 10,
    },

    // Texto de ingredientes
    ingrediente: {
        fontSize: 16,
        marginBottom: 6,
    },

    // Texto de pasos
    paso: {
        fontSize: 16,
        marginBottom: 10,
        lineHeight: 24,
    },

    // Botón volver
    boton: {
        backgroundColor: '#007AFF',
        marginHorizontal: 15,
        marginBottom: 20,
        padding: 15,
        borderRadius: 12,
    },

    // Texto del botón
    botonTexto: {
        color: 'white',
        textAlign: 'center',
        fontSize: 16,
        fontWeight: 'bold',
    },
});