import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, TextInput } from 'react-native';

export default function App() {
    const [novoIngrediente, setNovoIngrediente] = useState('');
    const [listaIngredientes, setListaIngredientes] = useState([]);

    const adicionarIngrediente = () => {
        if (novoIngrediente.trim() == '') return;

        const ingredienteObjeto = {
            id: String(Date.now()),
            texto: novoIngrediente,
        };

        setListaIngredientes([...listaIngredientes, ingredienteObjeto]);
        setNovoIngrediente('');
    };

    const removerIngrediente = (idParaRemover) => {
        const listaFiltrada = listaIngredientes.filter((item) => item.id !== idParaRemover);
        setListaIngredientes(listaFiltrada);
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.divNav}>
                    <View style={styles.navegar}>
                        <MaterialIcons name="home-filled" size={24} color="black" />
                    </View>

                    <View style={styles.navegar}>
                        <MaterialIcons name="keyboard-arrow-down" size={24} color="black" />
                        <Text style={styles.textoHeader}>Suas Receitas</Text>
                    </View>

                    <View style={styles.navegar}>
                        <MaterialIcons name="search" size={24} color="black" />
                        <Text style={styles.textoHeader}>Pesquisar</Text>
                    </View>
                </View>

                <View style={styles.navegar}>
                    <Image
                        source={require('./assets/logo.png')}
                        style={{ width: 120, height: 120 }}></Image>
                </View>
            </View>

            <View style={styles.containerReceita}>
                <View style={styles.receita}>
                    <Text style={styles.receitaTexto}>Bolo Red Velvet</Text>
                </View>
                <Image
                    source={require(`./assets/bolo.png`)}
                    style={{
                        width: 350,
                        height: 300,
                        borderBottomLeftRadius: 20,
                        borderBottomRightRadius: 20,
                    }}
                />
            </View>
            <View style={styles.ingredientes}>
                <TouchableOpacity
                    style={styles.botaoAdicionarIngrediente}
                    title="Adicionar Ingrediente">
                    <MaterialIcons name="add" size={30} color="white" />
                    <Text style={styles.textoAdd}>Adicionar Ingrediente</Text>
                </TouchableOpacity>
                <View style={styles.cardIngredientes}>
                    <Text style={styles.textoIngrediente}>1 xícara e meia (chá) de açúcar</Text>
                    <MaterialIcons name="delete-sweep" size={24} color="black" />
                </View>
                <View style={styles.cardIngredientes}>
                    <Text style={styles.textoIngrediente}>
                        1 colher (sopa) de essência de baunilha
                    </Text>
                    <MaterialIcons name="delete-sweep" size={24} color="black" />
                </View>
            </View>

            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.inputAdicionar}
                    placeholder="Digite aqui o novo ingrediente"
                    value={novoIngrediente}
                    onChangeText={setNovoIngrediente}></TextInput>
            </View>
            <StatusBar style="auto" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f7ecdd',
        justifyContent: 'baseline',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 50,
        width: '100%',
        height: 60,
        gap: 12,
        padding: 15,
    },
    divNav: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 18,
    },
    navegar: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    textoHeader: {
        color: '#733C41',
        fontSize: 15,
    },
    containerReceita: {
        margin: 20,
    },
    receita: {
        width: 170,
        height: 40,
        backgroundColor: '#E0ADB1',
        borderTopStartRadius: 20,
        borderTopEndRadius: 20,
        padding: 10,
        alignItems: 'center',
    },
    receitaTexto: {
        color: '#733C41',
        fontSize: 15,
    },
    ingredientes: {
        alignItems: 'center',
    },
    botaoAdicionarIngrediente: {
        width: 'auto',
        height: 40,
        backgroundColor: '#BA636B',
        borderRadius: 10,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 5,
        paddingLeft: 10,
        paddingRight: 15,
        marginBottom: 20,
    },
    textoAdd: {
        fontSize: 15,
        color: 'white',
    },
    cardIngredientes: {
        width: '80%',
        height: 'auto',
        flexDirection: 'row',
        marginBottom: 15,
        backgroundColor: '#E9D9C2',
        padding: 10,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    textoIngrediente: {
        fontSize: 12,
        color: 'black',
    },
});
