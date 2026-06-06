import { router } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

/*
  Lista de ingredientes de la receta.
  Luego los recorremos con map() para mostrarlos en pantalla.
*/
const ingredientes = [
    '1 pollo en presas',
    '2 cebollas coloradas',
    '2 cebollas blancas',
    '1 pimiento',
    '1 zanahoria',
    '1/2 taza de alverjas',
    '1/2 taza de pasas',
    '2 cucharaditas de aceite de achiote',
    '1 cucharadita de ajo',
    'Sal, pimienta y comino al gusto',
];

/*
  Pasos simplificados de preparación.
*/
const procedimiento = [
    'Cocinar el pollo con sal, pimienta y comino.',
    'Retirar el pollo y reservar el caldo.',
    'Preparar el arroz utilizando el caldo del pollo.',
    'Desmenuzar el pollo cocido.',
    'Sofreír cebolla, pimiento y ajo.',
    'Agregar zanahoria, alverjas y pasas.',
    'Incorporar el pollo desmenuzado.',
    'Mezclar con el arroz y cocinar unos minutos.',
    'Servir caliente.',
];

export default function ArrozScreen() {
    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={{ paddingBottom: 20 }}
        >
            {/* Imagen principal */}
            <Pressable
                style={({ pressed }) => ({
                    opacity: pressed ? 0.8 : 1,
                })}
            >
                <Image
                    source={require('../assets/images/arroz.jpg')}
                    style={styles.imagen}
                />
            </Pressable>

            {/* Nombre de la receta */}
            <Text style={styles.titulo}>
                Arroz con Pollo
            </Text>

            {/* Ingredientes */}
            <View style={styles.tarjeta}>
                <Text style={styles.subtitulo}>
                    Ingredientes
                </Text>

                {ingredientes.map((ingrediente, index) => (
                    <Text key={index} style={styles.ingrediente}>
                        • {ingrediente}
                    </Text>
                ))}
            </View>

            {/* Preparación */}
            <View style={styles.tarjeta}>
                <Text style={styles.subtitulo}>
                    Preparación
                </Text>

                {procedimiento.map((paso, index) => (
                    <Text key={index} style={styles.paso}>
                        {index + 1}. {paso}
                    </Text>
                ))}
            </View>

            {/* Regresar */}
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