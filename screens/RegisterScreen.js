import React, { useContext, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator } from "react-native";
import { AuthContext } from "../context/AuthContext";

export default function RegisterScreen({ navigation }) {
  const { register, loading } = useContext(AuthContext);
  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");
  const [nrCep, setNrCep] = useState("");
  const [senha, setSenha] = useState("");

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Cadastro</Text>

      <TextInput
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />
      <TextInput
        placeholder="CPF"
        value={cpf}
        onChangeText={setCpf}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />
      <TextInput
        placeholder="Data de Nascimento (YYYY-MM-DD)"
        value={dataNascimento}
        onChangeText={setDataNascimento}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />
      <TextInput
        placeholder="CEP"
        value={nrCep}
        onChangeText={setNrCep}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />
      <TextInput
        placeholder="Senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <TouchableOpacity
          onPress={() => register(nome, cpf, dataNascimento, nrCep, senha)}
          style={{ backgroundColor: "green", padding: 15, borderRadius: 5 }}
        >
          <Text style={{ color: "white", textAlign: "center" }}>Registrar</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={{ textAlign: "center", marginTop: 20 }}>
          Já tem conta? Faça login
        </Text>
      </TouchableOpacity>
    </View>
  );
}
