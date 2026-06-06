import { router } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

type RecetaTarjetaProps = {
    titulo: string;
    descripcion: string;
    imagen: any;
    ruta: string;
};

export default function RecetaTarjeta({
    titulo,
    descripcion,
    imagen,
    ruta,
}: RecetaTarjetaProps) {
    return (
        <View style={styles.tarjeta}>
            {/* Imagen de la receta */}
            <Image
                source={imagen}
                style={styles.imagen}
                resizeMode="cover"
            />

            {/* Nombre de la receta */}
            <Text style={styles.titulo}>
                {titulo}
            </Text>

            {/* Descripción corta */}
            <Text style={styles.descripcion}>
                {descripcion}
            </Text>

            {/* Navega a la pantalla de detalle */}
            <Pressable
                onPress={() => router.push(ruta as any)}
                style={styles.boton}
            >
                <Text style={styles.botonTexto}>
                    Ver Receta
                </Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    tarjeta: {
        backgroundColor: 'white',
        marginHorizontal: 15,
        marginBottom: 20,
        padding: 15,
        borderRadius: 20,
    },

    imagen: {
        width: '100%',
        height: 200,
        marginBottom: 15,
        borderRadius: 12,
    },

    titulo: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 15,
    },

    descripcion: {
        textAlign: 'center',
        color: '#666',
        marginVertical: 10,
    },

    boton: {
        backgroundColor: '#007AFF',
        padding: 14,
        borderRadius: 12,
    },

    botonTexto: {
        color: 'white',
        textAlign: 'center',
        fontWeight: 'bold',
    },
});