import { Items } from "@expo/ui/swift-ui";
import { useState } from "react";
import {Button, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
type Escola = {
  id: number;
  nome: string;
  idade: number;
};
export default function ExemploFlatList() {
  const listaAlunos: Escola[] = [
    { id: 1, nome: "Pedro Henrique", idade: 11 },
    { id: 2, nome: "João Souza", idade: 15 },
    { id: 3, nome: "Marcelo Perreira", idade: 13 },
    { id: 4, nome: "Lorenzo Miguel", idade: 17 },
    { id: 5, nome: "Rafaella Sophia", idade: 8 },
  ];

  const [listaNova, setListaNova] = useState<Escola[]>(listaAlunos);

  function adicionarAluno() {
    const aluno: Escola = {
      id: 6,
      nome: "Joãozinho",
      idade: 22,
    };
    setListaNova((anterior) => [...anterior, aluno]);
  }
  function removerUltimo() {
    const ultimo = listaNova[listaNova.length - 1];

    const ultlistaSemUltimo = listaNova.filter((item) => item !== ultimo);

    setListaNova(ultlistaSemUltimo);
  }
  function removerAluno(prod: Escola) {
    const lista = listaNova.filter((item) => item !== prod);
    setListaNova(lista);
  }
  const [selecionado,setSelecionado] = useState<number>(-1)
  return (
    <FlatList
      style={styles.lista}
      data={listaNova}
      renderItem={(item) => {
        return (
          <Pressable
            onPress={()=>setSelecionado(item.index)}
          
          style={[styles.card,(selecionado === item.index) && { backgroundColor: '#8cff2e'}]}>
            <Text style={styles.texto}>Id: {item.item.id}</Text>

            <Text style={styles.texto}>Nome: {item.item.nome}</Text>
            <Text style={styles.texto}>Idade: {item.item.idade}</Text>

            <View>
              <Button
                title={"lixeiraa"}
                color={"red"}
                onPress={() => {
                  removerAluno(item.item);
                }}
              />
            </View>
          </Pressable>
        );
      }}
      ListFooterComponent={() => {
        return (
          <View>
            <Text>{listaAlunos.length} Alunos(as)</Text>
            <Button title="adicionar" onPress={adicionarAluno} />
            <View></View>
            <View></View>
            <Button title="Remover  o Ultimo" onPress={removerUltimo} />
          </View>
        );
      }}
      ItemSeparatorComponent={() => {
        return <View style={styles.separador}></View>;
      }}
      ListHeaderComponent={() => {
        return (
          <View>
            <Text style={styles.titulo}>Lista de Alunos</Text>
          </View>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  lista: {
    height: 100,
  },
  card: {
    borderWidth: 2,
    borderRadius: 5,
    padding: 5,
  },
  texto: {
    fontSize: 20,
  },
  titulo: {
    fontSize: 30,
    color: "#ff850b",
  },
  separador: {
    borderWidth: 2,
    borderColor: "blue",
    margin: 5,
  },
});
