import React, { createContext, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { login as loginApi, register as registerApi } from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const login = async (cpf, senha) => {
    setLoading(true);
    try {
      const data = await loginApi({ cpf, senha });
      await AsyncStorage.setItem("userToken", data.token);
      setUser({ cpf: data.cpf, nome: data.nome });
    } catch (err) {
      alert(err.message || "Erro no login");
    } finally {
      setLoading(false);
    }
  };

  const register = async (nome, cpf, dataNascimento, nrCep, senha) => {
    setLoading(true);
    try {
      await registerApi({ nome, cpf, dataNascimento, nrCep, senha });
      alert("Usuário registrado com sucesso! Faça login.");
    } catch (err) {
      alert(err.message || "Erro no registro");
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    await AsyncStorage.removeItem("userToken");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
