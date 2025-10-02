import React, { useEffect, useState, useMemo } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { listMotos, createMoto, updateMoto, deleteMoto } from '../services/api';
import { useTheme } from '../theme/ThemeContext';

export default function MotosCrudScreen() {
  const theme = useTheme();
  const [motos, setMotos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [placa, setPlaca] = useState('');
  const [cpf, setCpf] = useState('');
  const [nv, setNv] = useState('');
  const [motor, setMotor] = useState('');
  const [renavam, setRenavam] = useState('');
  const [fipe, setFipe] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const res = await listMotos(1,100);
      setMotos(res.items || []);
    } catch (e) {
      Alert.alert('Erro', e.message || 'Falha ao carregar motos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async () => {
    if (!placa) return Alert.alert('Validação', 'Placa é obrigatória');
    setLoading(true);
    try {
      await createMoto({ placa, cpf, nv, motor, renavam, fipe });
      Alert.alert('Sucesso', 'Moto criada');
      setPlaca(''); setCpf(''); setNv(''); setMotor(''); setRenavam(''); setFipe('');
      await load();
    } catch (e) {
      Alert.alert('Erro', e.response?.data?.message || e.message || 'Erro ao criar');
    } finally { setLoading(false); }
  };

  const handleDelete = (p) => {
    Alert.alert('Confirmar', `Remover moto ${p}?`, [
      { text: 'Cancelar' }, 
      { text: 'OK', onPress: async () => {
        setLoading(true);
        try { await deleteMoto(p); await load(); }
        catch(e){ Alert.alert('Erro', e.message||''); } finally { setLoading(false); }
      }}
    ]);
  };

  return (
    <View style={{ flex:1, padding:16, backgroundColor: theme.colors.background }}>
      <Text style={{ fontSize:18, color: theme.colors.text, marginBottom:8 }}>Motos (CRUD)</Text>
      {loading && <ActivityIndicator size='large' />}
      <FlatList
        data={motos}
        keyExtractor={(i)=>i.placa}
        renderItem={({item}) => (
          <View style={{ padding:8, borderBottomWidth:1, borderColor: theme.colors.border }}>
            <Text style={{ color: theme.colors.text }}>{item.placa} - {item.motor} - {item.cpf}</Text>
            <View style={{ flexDirection:'row', marginTop:6 }}>
              <TouchableOpacity onPress={()=>{ setPlaca(item.placa); setCpf(item.cpf); setNv(item.nv); setMotor(item.motor); setRenavam(item.renavam); setFipe(item.fipe); }} style={{ marginRight:8 }}>
                <Text style={{ color: theme.colors.primary }}>Editar</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={()=>handleDelete(item.placa)}>
                <Text style={{ color: theme.colors.danger }}>Remover</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
      <View style={{ marginTop:12 }}>
        <TextInput placeholder='Placa' value={placa} onChangeText={setPlaca} style={{ borderWidth:1, padding:8, marginBottom:6, borderColor: theme.colors.border, color: theme.colors.text, backgroundColor: theme.colors.card }} placeholderTextColor={theme.colors.textSecondary} />
        <TextInput placeholder='CPF' value={cpf} onChangeText={setCpf} style={{ borderWidth:1, padding:8, marginBottom:6, borderColor: theme.colors.border, color: theme.colors.text, backgroundColor: theme.colors.card }} placeholderTextColor={theme.colors.textSecondary} />
        <TextInput placeholder='NV' value={nv} onChangeText={setNv} style={{ borderWidth:1, padding:8, marginBottom:6, borderColor: theme.colors.border, color: theme.colors.text, backgroundColor: theme.colors.card }} placeholderTextColor={theme.colors.textSecondary} />
        <TextInput placeholder='Motor' value={motor} onChangeText={setMotor} style={{ borderWidth:1, padding:8, marginBottom:6, borderColor: theme.colors.border, color: theme.colors.text, backgroundColor: theme.colors.card }} placeholderTextColor={theme.colors.textSecondary} />
        <TextInput placeholder='Renavam' value={renavam} onChangeText={setRenavam} style={{ borderWidth:1, padding:8, marginBottom:6, borderColor: theme.colors.border, color: theme.colors.text, backgroundColor: theme.colors.card }} placeholderTextColor={theme.colors.textSecondary} />
        <TextInput placeholder='Fipe' value={fipe} onChangeText={setFipe} style={{ borderWidth:1, padding:8, marginBottom:6, borderColor: theme.colors.border, color: theme.colors.text, backgroundColor: theme.colors.card }} placeholderTextColor={theme.colors.textSecondary} />
        <TouchableOpacity onPress={handleCreate} style={{ backgroundColor: theme.colors.primary, padding:12, borderRadius:6 }}>
          <Text style={{ color: theme.colors.primaryContrast, textAlign:'center' }}>Salvar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
