import axios from 'axios';
import { Platform } from 'react-native';

const API = axios.create({
  baseURL: Platform.select({
    ios: "http://localhost:5000/api",
    android: "http://10.0.2.2:5000/api",
    default: "http://localhost:5000/api"
  }),
  timeout: 10000
});

// Auth
export const register = async ({ cpf, nome, dataNascimento, nrCep, senha }) => {
  const response = await API.post("/auth/register", {
    cpf,
    nome,
    dataNascimento,
    nrCep,
    senha,
  });
  return response.data;
};

export const login = async ({ cpf, senha }) => {
  const response = await API.post("/auth/login", {
    cpf,
    senha,
  });
  return response.data;
};

// Motos CRUD
export const listMotos = async (page = 1, pageSize = 20) => {
  const response = await API.get(`/motos?page=${page}&pageSize=${pageSize}`);
  return response.data;
};

export const getMoto = async (placa) => {
  const response = await API.get(`/motos/${placa}`);
  return response.data;
};

export const createMoto = async (moto) => {
  const response = await API.post('/motos', moto);
  return response.data;
};

export const updateMoto = async (placa, moto) => {
  const response = await API.put(`/motos/${placa}`, moto);
  return response.data;
};

export const deleteMoto = async (placa) => {
  const response = await API.delete(`/motos/${placa}`);
  return response.data;
};

// Enderecos CRUD
export const listEnderecos = async (page = 1, pageSize = 20) => {
  const response = await API.get(`/enderecos?page=${page}&pageSize=${pageSize}`);
  return response.data;
};

export const getEndereco = async (nrCep) => {
  const response = await API.get(`/enderecos/${nrCep}`);
  return response.data;
};

export const createEndereco = async (endereco) => {
  const response = await API.post('/enderecos', endereco);
  return response.data;
};

export const updateEndereco = async (nrCep, endereco) => {
  const response = await API.put(`/enderecos/${nrCep}`, endereco);
  return response.data;
};

export const deleteEndereco = async (nrCep) => {
  const response = await API.delete(`/enderecos/${nrCep}`);
  return response.data;
};

export default API;
