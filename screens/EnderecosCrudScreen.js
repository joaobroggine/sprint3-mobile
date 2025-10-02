import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { listEnderecos, createEndereco, deleteEndereco } from '../services/api';
import { useTheme } from '../theme/ThemeContext';

export default function EnderecosCrudScreen() {
  const theme = useTheme();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [nrCep, setNrCep] = useState('');
  const [idPais, setIdPais] = useState('');
  const [siglaEstado, setSiglaEstado] = useState('');
  const [cidade, setCidade] = useState('');
  const [logradouro, setLogradouro] = useState('');

  const load = async ()=>{
    setLoading(true);
    try{ const res = await listEnderecos(1,100); setItems(res.items||[]); }
    catch(e){ Alert.alert('Erro', e.message||''); }
    finally{ setLoading(false); }
  };

  useEffect(()=>{ load(); }, []);

  const handleCreate = async ()=>{
    if(!nrCep) return Alert.alert('Validação','CEP obrigatório');
    setLoading(true);
    try{
      await createEndereco({ nrCep, idPais, siglaEstado, cidade, logradouro });
      Alert.alert('Sucesso','Endereço criado');
      setNrCep(''); setIdPais(''); setSiglaEstado(''); setCidade(''); setLogradouro('');
      await load();
    } catch(e){ Alert.alert('Erro', e.response?.data?.message || e.message || 'Erro'); }
    finally{ setLoading(false); }
  };

  const handleDelete = (n)=> Alert.alert('Confirmar', `Remover ${n}?`, [{text:'Cancelar'},{text:'OK', onPress: async ()=>{ setLoading(true); try{ await deleteEndereco(n); await load(); }catch(e){Alert.alert('Erro',e.message)} finally{setLoading(false)} }}]);

  return (
    <View style={{ flex:1, padding:16, backgroundColor: theme.colors.background }}>
      <Text style={{ fontSize:18, color: theme.colors.text, marginBottom:8 }}>Endereços (CRUD)</Text>
      {loading && <ActivityIndicator size='large' />}
      <FlatList data={items} keyExtractor={(i)=>i.nrCep} renderItem={({item})=> (
        <View style={{ padding:8, borderBottomWidth:1, borderColor: theme.colors.border }}>
          <Text style={{ color: theme.colors.text }}>{item.nrCep} - {item.cidade} - {item.siglaEstado}</Text>
          <TouchableOpacity onPress={()=>handleDelete(item.nrCep)}><Text style={{ color: theme.colors.danger }}>Remover</Text></TouchableOpacity>
        </View>
      )} />
      <TextInput placeholder='CEP' value={nrCep} onChangeText={setNrCep} style={{ borderWidth:1, padding:8, marginBottom:6, borderColor: theme.colors.border, color: theme.colors.text, backgroundColor: theme.colors.card }} placeholderTextColor={theme.colors.textSecondary} />
      <TextInput placeholder='PaisId' value={idPais} onChangeText={setIdPais} style={{ borderWidth:1, padding:8, marginBottom:6, borderColor: theme.colors.border, color: theme.colors.text, backgroundColor: theme.colors.card }} placeholderTextColor={theme.colors.textSecondary} />
      <TextInput placeholder='Estado (UF)' value={siglaEstado} onChangeText={setSiglaEstado} style={{ borderWidth:1, padding:8, marginBottom:6, borderColor: theme.colors.border, color: theme.colors.text, backgroundColor: theme.colors.card }} placeholderTextColor={theme.colors.textSecondary} />
      <TextInput placeholder='Cidade' value={cidade} onChangeText={setCidade} style={{ borderWidth:1, padding:8, marginBottom:6, borderColor: theme.colors.border, color: theme.colors.text, backgroundColor: theme.colors.card }} placeholderTextColor={theme.colors.textSecondary} />
      <TextInput placeholder='Logradouro' value={logradouro} onChangeText={setLogradouro} style={{ borderWidth:1, padding:8, marginBottom:6, borderColor: theme.colors.border, color: theme.colors.text, backgroundColor: theme.colors.card }} placeholderTextColor={theme.colors.textSecondary} />
      <TouchableOpacity onPress={handleCreate} style={{ backgroundColor: theme.colors.primary, padding:12, borderRadius:6 }}><Text style={{ color: theme.colors.primaryContrast, textAlign:'center' }}>Salvar</Text></TouchableOpacity>
    </View>
  );
}
