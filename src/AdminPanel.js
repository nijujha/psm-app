import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';

export default function AdminPanel({ user, chats }) {
  const isOwner = user?.role === 'owner';
  const [tab, setTab] = useState('crm');

  if (!isOwner) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Sirf Owner ke liye hai</Text>
        <Text>Aap Owner nahi ho, isliye Admin Panel nahi dikhega.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Admin Panel - PSM</Text>
      <Text style={styles.sub}>Owner: {user?.name}</Text>

      <View style={styles.row}>
        <TouchableOpacity style={[styles.btn, tab === 'crm' && styles.active]} onPress={() => setTab('crm')}>
          <Text style={styles.btnText}>CRM Sheet</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btn, tab === 'chat' && styles.active]} onPress={() => setTab('chat')}>
          <Text style={styles.btnText}>Chat / Voice Chat</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btn, tab === 'owner' && styles.active]} onPress={() => setTab('owner')}>
          <Text style={styles.btnText}>Owner Options</Text>
        </TouchableOpacity>
      </View>

      {tab === 'crm' && (
        <FlatList
          data={chats || []}
          keyExtractor={(item, i) => String(i)}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.bold}>{item.name || 'Customer'}</Text>
              <Text>{item.phone || ''}</Text>
              <Text>{item.lastMessage || 'Voice Chat ke baad yaha aayega'}</Text>
            </View>
          )}
          ListEmptyComponent={<Text>Abhi koi CRM data nahi hai. Chat ke baad yaha add hoga.</Text>}
        />
      )}

      {tab === 'chat' && (
        <View style={styles.card}>
          <Text style={styles.bold}>Chat + Voice Chat Log</Text>
          <Text>Voice Chat khatam hote hi uska summary CRM Sheet me save hoga.</Text>
        </View>
      )}

      {tab === 'owner' && (
        <View style={styles.card}>
          <Text style={styles.bold}>Owner Options</Text>
          <Text>- Sab Users dekho</Text>
          <Text>- CRM Sheet download karo</Text>
          <Text>- UI Settings badlo</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 4 },
  sub: { color: '#666', marginBottom: 12 },
  row: { flexDirection: 'row', gap: 8, marginBottom: 12, flexWrap: 'wrap' },
  btn: { padding: 10, backgroundColor: '#ddd', borderRadius: 10 },
  active: { backgroundColor: '#4F46E5' },
  btnText: { color: '#000', fontWeight: '600' },
  card: { padding: 12, backgroundColor: '#F3F4F6', borderRadius: 12, marginBottom: 10 },
  bold: { fontWeight: 'bold' },
});
