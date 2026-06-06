import { router } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

/*
  Ingredientes del ceviche de camarón.
*/
const ingredientes = [
    '1 kg de camarones cocidos',
    '3 tomates',
    '1 cebolla perla',
    '2 cebollas paiteñas',
    '1 taza de cilantro',
    '1/2 taza de aceite',
    '1/2 taza de jugo de limón',
    '1/2 taza de jugo de naranja',
    'Sal al gusto',
    'Pimienta al gusto',
];

/*
  Preparación resumida.
*/
const procedimiento = [
    'Picar la cebolla perla y dejar reposar con limón y sal.',
    'Lavar y enfriar la cebolla paiteña.',
    'Licuar tomate, cilantro y cebolla perla.',
    'Agregar aceite y formar una mezcla homogénea.',
    'Mezclar con el jugo de naranja.',
    'Añadir los camarones cocidos.',
    'Dejar reposar durante 10 minutos.',
    'Agregar la cebolla paiteña.',
    'Servir con cilantro y acompañar con chifles.',
];

export default function CevicheScreen() {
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
                    source={require('../assets/images/ceviche.jpg')}
                    style={styles.imagen}
                />
            </Pressable>

            {/* Nombre de la receta */}
            <Text style={styles.titulo}>
                Ceviche de Camarón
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