import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

export default function OwnerHome({ name, onOpenAdmin, onAddManager, onAddWorker }) {
  return (
    <ScrollView style={styles.page}>
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>PSM</Text>
          <Text style={styles.welcome}>Namaste, {name || 'Owner'}</Text>
        </View>
        <TouchableOpacity style={styles.adminBtn} onPress={onOpenAdmin}>
          <Text style={styles.adminText}>Admin Panel</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.targetCard}>
        <Text style={styles.label}>Is Mahine Ka Target</Text>
        <Text style={styles.target}>₹4,50,000</Text>
        <View style={styles.barBg}>
          <View style={styles.barFill} />
        </View>
        <Text style={styles.small}>Abhi tak ka kaam yahan dikhega</Text>
      </View>

      <View style={styles.row}>
        <View style={styles.card}><Text style={styles.cardTitle}>Aaj Ka Kaam</Text><Text style={styles.cardValue}>0</Text></View>
        <View style={styles.card}><Text style={styles.cardTitle}>Team</Text><Text style={styles.cardValue}>0</Text></View>
      </View>
      <View style={styles.row}>
        <View style={styles.card}><Text style={styles.cardTitle}>Pending</Text><Text style={styles.cardValue}>0</Text></View>
        <View style={styles.card}><Text style={styles.cardTitle}>Collection</Text><Text style={styles.cardValue}>₹0</Text></View>
      </View>

      <Text style={styles.heading}>Team Members</Text>
      <View style={styles.teamCard}>
        <Text style={styles.small}>Manager aur Worker yahan dikhenge</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={onAddManager}>
        <Text style={styles.buttonText}>Add Manager</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button2} onPress={onAddWorker}>
        <Text style={styles.buttonText}>Add Worker</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#EAF4FF', padding: 16 },
  header: { backgroundColor: '#0A1F44', borderRadius: 18, padding: 18, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  logo: { color: '#FFFFFF', fontSize: 26, fontWeight: 'bold' },
  welcome: { color: '#BFE3FF', marginTop: 4 },
  adminBtn: { backgroundColor: '#29B6F6', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 9 },
  adminText: { color: '#FFFFFF', fontWeight: 'bold' },
  targetCard: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 18, marginTop: 16 },
  label: { color: '#5A6B84' },
  target: { color: '#0A1F44', fontSize: 32, fontWeight: 'bold', marginVertical: 8 },
  barBg: { height: 10, backgroundColor: '#D6ECFF', borderRadius: 10 },
  barFill: { height: 10, width: '35%', backgroundColor: '#29B6F6', borderRadius: 10 },
  small: { color: '#5A6B84', marginTop: 8 },
  row: { flexDirection: 'row', gap: 12, marginTop: 12 },
  card: { flex: 1, backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16 },
  cardTitle: { color: '#5A6B84' },
  cardValue: { color: '#0A1F44', fontSize: 24, fontWeight: 'bold', marginTop: 6 },
  heading: { color: '#0A1F44', fontSize: 19, fontWeight: 'bold', marginTop: 22, marginBottom: 10 },
  teamCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16 },
  button: { backgroundColor: '#29B6F6', borderRadius: 14, padding: 15, alignItems: 'center', marginTop: 18 },
  button2: { backgroundColor: '#0A1F44', borderRadius: 14, padding: 15, alignItems: 'center', marginTop: 12, marginBottom: 30 },
  buttonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 16 },
});
