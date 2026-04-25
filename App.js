import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    View,
    Image,
    TouchableOpacity,
    TextInput,
    useWindowDimensions,
} from 'react-native';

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
                        <Image
                            source={require('./assets/logo.png')}
                            style={{ width: 150, height: 150 }}></Image>
                    </View>

                    <View style={[styles.icones, { flexDirection: 'row' }]}>
                        <View style={styles.navegar}>
                            <MaterialIcons name="home-filled" size={30} color="black" />
                        </View>

                        <View style={styles.navegar}>
                            <MaterialIcons name="keyboard-arrow-down" size={25} color="black" />
                            <Text style={styles.textoHeader}>Suas Receitas</Text>
                        </View>

                        <View style={styles.navegar}>
                            <MaterialIcons name="search" size={25} color="black" />
                            <Text style={styles.textoHeader}>Pesquisar</Text>
                        </View>
                    </View>
                </View>
            </View>

            <ScrollView>
                <View style={styles.containerReceita}>
                    <View style={styles.receita}>
                        <Text style={styles.receitaTexto}>Bolo Red Velvet</Text>
                    </View>
                    <Image
                        source={require(`./assets/bolo.png`)}
                        style={{
                            width: '100%',
                            height: 300,
                            borderBottomLeftRadius: 20,
                            borderBottomRightRadius: 20,
                            borderTopRightRadius: 20,
                        }}
                    />
                </View>
                <View style={[styles.ingredientes, { width: '100%', alignItems: 'center' }]}>
                    <TouchableOpacity
                        style={styles.botaoAdicionarIngrediente}
                        onPress={adicionarIngrediente}
                        title="Adicionar Ingrediente">
                        <MaterialIcons name="add" size={30} color="white" />

                        <Text style={styles.textoAdd}>Adicionar Ingrediente</Text>
                    </TouchableOpacity>

                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.inputAdicionar}
                            placeholder="Digite aqui o novo ingrediente"
                            value={novoIngrediente}
                            blurOnSubmit={true}
                            multiline={true}
                            onChangeText={setNovoIngrediente}
                            onSubmitEditing={adicionarIngrediente}></TextInput>
                    </View>

                    {listaIngredientes.map((item) => (
                        <View key={item.id} style={styles.cardIngredientes}>
                            <Text style={styles.textoIngrediente}>{item.texto}</Text>

                            <TouchableOpacity
                                style={{ flexShrink: 0 }}
                                onPress={() => removerIngrediente(item.id)}>
                                <MaterialIcons name="delete-sweep" size={32} color="black" />
                            </TouchableOpacity>
                        </View>
                    ))}
                </View>
            </ScrollView>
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
        justifyContent: 'center',
        width: '100%',
        gap: 12,
    },
    divNav: {
        alignItems: 'center',
        width: '100%',
    },
    navegar: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    icones: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        width: '100%',
        padding: 10,
    },
    textoHeader: {
        color: '#733C41',
        fontSize: 20,
    },
    containerReceita: {
        width: '100%',
        paddingHorizontal: 30,
        paddingVertical: 30,
    },
    receita: {
        width: 200,
        height: 40,
        backgroundColor: '#E0ADB1',
        borderTopStartRadius: 20,
        borderTopEndRadius: 20,
        padding: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    receitaTexto: {
        color: '#733C41',
        fontSize: 18,
        fontWeight: 'bold',
    },
    ingredientes: {
        width: '100%',
    },
    botaoAdicionarIngrediente: {
        width: '70%',
        height: 40,
        marginBottom: 20,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        backgroundColor: '#BA636B',
        borderRadius: 10,
        gap: 5,
    },
    textoAdd: {
        fontSize: 17,
        color: 'white',
    },
    cardIngredientes: {
        width: '90%',
        flexDirection: 'row',
        marginBottom: 15,
        backgroundColor: '#E9D9C2',
        padding: 10,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 10,
    },
    textoIngrediente: {
        flex: 1,
        fontSize: 17,
        color: 'black',
        maxWidth: '85%',
    },
    inputContainer: {
        width: '80%',
    },
    inputAdicionar: {
        width: '100%',
        backgroundColor: '#E0ADB1',
        color: '#733C41',
        fontSize: 15,
        fontWeight: 'bold',
        paddingHorizontal: 20,
        marginBottom: 30,
        alignContent: 'center',
        borderRadius: 10,
    },
});
