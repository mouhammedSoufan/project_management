import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { signInSuccess, signOut } from '../store/slices/authSlice';

export default function ProfileScreen() {
  const dispatch = useDispatch();
  const user = useSelector((s: RootState) => s.auth.user);

  function mockSignIn() {
    dispatch(
      signInSuccess({
        user: { id: 'u1', name: 'Jane Doe', email: 'jane@example.com' },
        token: 'mock-token',
      })
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      {user ? (
        <>
          <Text style={styles.line}>Name: {user.name}</Text>
          <Text style={styles.line}>Email: {user.email}</Text>
          <TouchableOpacity style={styles.btn} onPress={() => dispatch(signOut())}>
            <Text style={styles.btnText}>Sign Out</Text>
          </TouchableOpacity>
        </>
      ) : (
        <TouchableOpacity style={styles.btn} onPress={mockSignIn}>
          <Text style={styles.btnText}>Mock Sign In</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12 },
  line: { fontSize: 16, marginBottom: 8 },
  btn: { backgroundColor: '#111', paddingVertical: 14, borderRadius: 10, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
