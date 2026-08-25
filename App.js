import { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Button,
} from 'react-native';

import { CameraView, useCameraPermissions } from 'expo-camera';

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [torch, setTorch] = useState(false);

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>
          Потрібен дозвіл
        </Text>

        <Button
          title="Дозвіл камери"
          onPress={requestPermission}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing="back"
        enableTorch={torch}
      />

      <View style={styles.controls}>
        <Text style={styles.status}>
          Статус: {torch ? 'ON' : 'OFF'}
        </Text>

        <Button
          title={torch ? 'OFF' : 'ON'}
          onPress={() => setTorch(!torch)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  camera: {
    flex: 1,
  },

  controls: {
    padding: 30,
    backgroundColor: '#fff',
  },

  status: {
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 20,
  },

  text: {
    textAlign: 'center',
    fontSize: 18,
    marginBottom: 20,
  },

});