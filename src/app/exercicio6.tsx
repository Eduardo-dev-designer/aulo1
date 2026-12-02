
import { useState } from "react";
import {Button,FlatList,Pressable,StyleSheet,Text,TextInput,View,} from "react-native";

type Item = {
  id: number;
  nome: string;
};

export default function Exercicio6() {
  const [nome, setNome] = useState<string>("");
  const [lista, setLista] = useState<Item[]>([]);
  const [selecionado, setSelecionado] = useState<number>(-1);

  function adicionarItem() {
    if (nome.trim() === "") {
      return;
    }

    const novoItem: Item = {
      id: Date.now(),
      nome: nome.trim(),
    };

    setLista((anterior) => [...anterior, novoItem]);
    setNome("");
  }

  function removerItem(prod: Item) {
    const novaLista = lista.filter((item) => item.id !== prod.id);
    setLista(novaLista);

    if (selecionado === prod.id) {
      setSelecionado(-1);
    }
  }

  return (
    <FlatList
      style={styles.lista}
      data={lista}
      keyExtractor={(item) => item.id.toString()}
      renderItem={(item) => {
        return (
          <Pressable
            onPress={() => setSelecionado(item.index)}
            style={[
              styles.card,
              selecionado === item.index && {
                backgroundColor: "#8cff2e",
              },
            ]}
          >
            <Text style={styles.texto}>
              {item.item.nome}
            </Text>

            <View>
              <Button
                title="Remover"
                color="red"
                onPress={() => removerItem(item.item)}
              />
            </View>
          </Pressable>
        );
      }}
      ListHeaderComponent={() => {
        return (
          <View>
            <Text style={styles.titulo}>Rancho do Mês</Text>

            <TextInput
              style={styles.input}
              placeholder="Digite um produto"
              value={nome}
              onChangeText={setNome}
            />

            <Button
              title="Adicionar"
              onPress={adicionarItem}
            />

            <Text style={styles.subtitulo}>
              Produtos: {lista.length}
            </Text>
          </View>
        );
      }}
      ListEmptyComponent={() => {
        return (
          <Text style={styles.vazio}>
            Nenhum produto adicionado.
          </Text>
        );
      }}
      ItemSeparatorComponent={() => {
        return <View style={styles.separador}></View>;
      }}
    />
  );
}

const styles = StyleSheet.create({
  lista: {
    flex: 1,
    padding: 15,
    marginTop: 40,
  },
  titulo: {
    fontSize: 30,
    color: "#0800f1",
    marginBottom: 15,
  },
  subtitulo: {
    fontSize: 20,
    marginTop: 20,
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderRadius: 5,
    padding: 12,
    marginBottom: 10,
  },
  card: {
    borderWidth: 2,
    borderRadius: 5,
    padding: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#ff0000",
  },
  texto: {
    fontSize: 20,
  },
  separador: {
    borderWidth: 1,
    borderColor: "black",
    margin: 5,
  },
  vazio: {
    fontSize: 17,
    textAlign: "center",
    marginTop: 30,
    color: "gray",
  },
});
