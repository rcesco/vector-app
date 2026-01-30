import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Alert,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import SignatureScreen, { SignatureViewRef } from 'react-native-signature-canvas';
import { CameraView, useCameraPermissions } from 'expo-camera';
import {
  FaceDetectionProvider,
  useFacesInPhoto,
} from '@infinitered/react-native-mlkit-face-detection';
import { colors, typography, spacing, borderRadius } from '../theme';
import { Button } from '../components/Button';
import { mockEPIRequests } from '../data/mockEPIRequests';

interface EPISignatureScreenProps {
  requestId: string;
  onGoBack: () => void;
}

const EPISignatureContent: React.FC<EPISignatureScreenProps> = ({
  requestId,
  onGoBack,
}) => {
  const request = mockEPIRequests.find(r => r.id === requestId);

  const [signatureData, setSignatureData] = useState<string | null>(null);
  const [selfieUri, setSelfieUri] = useState<string | null>(null);
  const [cameraVisible, setCameraVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [scrollEnabled, setScrollEnabled] = useState(true);

  const signatureRef = useRef<SignatureViewRef>(null);
  const cameraRef = useRef<CameraView>(null);

  const [permission, requestPermission] = useCameraPermissions();

  // Face detection hook - automatically detects faces when selfieUri changes
  const { faces, status: faceStatus } = useFacesInPhoto(selfieUri || undefined);

  const faceDetected = faces.length > 0;
  const detectingFace = faceStatus === 'detecting';

  const handleSignature = (signature: string) => {
    if (signature) {
      setSignatureData(signature);
    }
  };

  const handleClearSignature = () => {
    setSignatureData(null);
    signatureRef.current?.clearSignature();
  };

  const handleOpenCamera = async () => {
    if (!permission?.granted) {
      const result = await requestPermission();
      if (!result.granted) {
        Alert.alert(
          'Permissão Necessária',
          'Precisamos de acesso à câmera para tirar sua selfie de confirmação.',
        );
        return;
      }
    }
    setCameraVisible(true);
  };

  const handleTakeSelfie = async () => {
    if (!cameraRef.current) return;

    try {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.7 });
      if (!photo) return;

      setSelfieUri(photo.uri);
      setCameraVisible(false);
    } catch (error) {
      console.error('Error taking photo:', error);
      Alert.alert('Erro', 'Não foi possível capturar a foto. Tente novamente.');
    }
  };

  const handleRetakeSelfie = () => {
    setSelfieUri(null);
    setCameraVisible(true);
  };

  const handleSubmit = () => {
    if (!signatureData || !selfieUri || !faceDetected) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert(
        'Recebimento Confirmado',
        'Sua assinatura e selfie foram registradas com sucesso.',
        [{ text: 'OK', onPress: onGoBack }],
      );
    }, 1500);
  };

  const signatureWebStyle = `
    .m-signature-pad {
      background-color: ${colors.backgroundSecondary};
      border: none;
      box-shadow: none;
    }
    .m-signature-pad--body {
      border: none;
    }
    .m-signature-pad--footer {
      display: none;
    }
    body, html {
      background-color: ${colors.backgroundSecondary};
    }
  `;

  const canSubmit = signatureData && selfieUri && faceDetected;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.backgroundSecondary} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={onGoBack}>
          <Ionicons name="arrow-back" size={22} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Confirmar Recebimento</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        scrollEnabled={scrollEnabled}
      >
        {/* Request Info */}
        {request && (
          <View style={styles.infoCard}>
            <Ionicons name="shield-checkmark-outline" size={24} color={colors.primary} />
            <View style={styles.infoText}>
              <Text style={styles.infoTitle}>{request.epiName}</Text>
              <Text style={styles.infoSubtitle}>Quantidade: {request.quantity}</Text>
            </View>
          </View>
        )}

        {/* Signature Section */}
        <Text style={styles.sectionTitle}>Assinatura</Text>
        <View style={styles.signatureCard}>
          {signatureData ? (
            <View style={styles.signaturePreview}>
              <Image
                source={{ uri: signatureData }}
                style={styles.signatureImage}
                resizeMode="contain"
              />
              <TouchableOpacity style={styles.redoButton} onPress={handleClearSignature}>
                <Ionicons name="refresh-outline" size={18} color={colors.error} />
                <Text style={styles.redoText}>Refazer</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.signatureContainer}>
              <SignatureScreen
                ref={signatureRef}
                onOK={handleSignature}
                onEmpty={() => Alert.alert('Aviso', 'Por favor, faça sua assinatura.')}
                onBegin={() => setScrollEnabled(false)}
                onEnd={() => setScrollEnabled(true)}
                webStyle={signatureWebStyle}
                backgroundColor={colors.backgroundSecondary}
                penColor="#FFFFFF"
                minWidth={2}
                maxWidth={4}
              />
              <View style={styles.signatureActions}>
                <TouchableOpacity
                  style={styles.signatureActionBtn}
                  onPress={() => signatureRef.current?.clearSignature()}
                >
                  <Ionicons name="trash-outline" size={18} color={colors.textSecondary} />
                  <Text style={styles.clearText}>Limpar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.signatureActionBtn, styles.confirmBtn]}
                  onPress={() => signatureRef.current?.readSignature()}
                >
                  <Ionicons name="checkmark-outline" size={18} color={colors.primary} />
                  <Text style={styles.confirmText}>Confirmar</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>

        {/* Selfie Section */}
        <Text style={styles.sectionTitle}>Selfie de Confirmação</Text>
        <View style={styles.selfieCard}>
          {selfieUri ? (
            <View style={styles.selfiePreview}>
              <Image source={{ uri: selfieUri }} style={styles.selfieImage} />
              {detectingFace ? (
                <View style={styles.detectingBadge}>
                  <Ionicons name="scan-outline" size={16} color={colors.info} />
                  <Text style={styles.detectingText}>Detectando rosto...</Text>
                </View>
              ) : faceDetected ? (
                <View style={styles.faceDetectedBadge}>
                  <Ionicons name="checkmark-circle" size={16} color={colors.success} />
                  <Text style={styles.faceDetectedText}>Rosto detectado</Text>
                </View>
              ) : (
                <View style={styles.faceNotDetectedBadge}>
                  <Ionicons name="alert-circle" size={16} color={colors.error} />
                  <Text style={styles.faceNotDetectedText}>
                    Rosto não detectado. Tire novamente.
                  </Text>
                </View>
              )}
              <Button
                title="Tirar novamente"
                variant="outline"
                onPress={handleRetakeSelfie}
                icon="camera-outline"
                style={{ marginTop: spacing.md }}
              />
            </View>
          ) : cameraVisible ? (
            <View style={styles.cameraContainer}>
              <CameraView
                ref={cameraRef}
                style={styles.camera}
                facing="front"
              />
              <View style={styles.cameraOverlay}>
                <View style={styles.faceGuide} />
              </View>
              <TouchableOpacity style={styles.captureButton} onPress={handleTakeSelfie}>
                <View style={styles.captureInner} />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.closeCameraBtn}
                onPress={() => setCameraVisible(false)}
              >
                <Ionicons name="close" size={24} color={colors.textPrimary} />
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity style={styles.openCameraButton} onPress={handleOpenCamera}>
              <Ionicons name="camera-outline" size={40} color={colors.primary} />
              <Text style={styles.openCameraText}>Abrir Câmera</Text>
              <Text style={styles.openCameraHint}>
                Tire uma selfie para confirmar sua identidade
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Submit */}
        <View style={styles.submitContainer}>
          <Button
            title="Confirmar Recebimento"
            onPress={handleSubmit}
            icon="checkmark-circle-outline"
            fullWidth
            size="large"
            loading={loading}
            disabled={!canSubmit}
          />
          <Button
            title="Cancelar"
            onPress={onGoBack}
            variant="ghost"
            fullWidth
            style={{ marginTop: spacing.md }}
          />
        </View>
      </ScrollView>
    </View>
  );
};

// Wrap the component with FaceDetectionProvider
export const EPISignatureScreen: React.FC<EPISignatureScreenProps> = (props) => {
  return (
    <FaceDetectionProvider>
      <EPISignatureContent {...props} />
    </FaceDetectionProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: 56,
    paddingBottom: spacing.lg,
    backgroundColor: colors.backgroundSecondary,
  },
  backBtn: {
    width: 42,
    height: 42,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  headerRight: {
    width: 42,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.xl,
    paddingBottom: 40,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.xxl,
    gap: spacing.md,
  },
  infoText: {
    flex: 1,
  },
  infoTitle: {
    ...typography.h4,
    color: colors.textPrimary,
  },
  infoSubtitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  signatureCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.xxl,
    overflow: 'hidden',
  },
  signatureContainer: {
    height: 200,
  },
  signaturePreview: {
    padding: spacing.lg,
  },
  signatureImage: {
    width: '100%',
    height: 150,
    backgroundColor: colors.backgroundSecondary,
    borderRadius: borderRadius.md,
  },
  redoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.md,
    padding: spacing.sm,
    gap: spacing.xs,
  },
  redoText: {
    ...typography.bodyMedium,
    color: colors.error,
  },
  signatureActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  signatureActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.sm,
    gap: spacing.xs,
  },
  confirmBtn: {
    backgroundColor: `${colors.primary}20`,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
  },
  clearText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  confirmText: {
    ...typography.bodyMedium,
    color: colors.primary,
  },
  selfieCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.xxl,
    overflow: 'hidden',
  },
  selfiePreview: {
    padding: spacing.lg,
    alignItems: 'center',
  },
  selfieImage: {
    width: 200,
    height: 200,
    borderRadius: borderRadius.lg,
  },
  detectingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: `${colors.info}20`,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    marginTop: spacing.md,
    gap: spacing.xs,
  },
  detectingText: {
    ...typography.caption,
    color: colors.info,
    fontWeight: '600',
  },
  faceDetectedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: `${colors.success}20`,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    marginTop: spacing.md,
    gap: spacing.xs,
  },
  faceDetectedText: {
    ...typography.caption,
    color: colors.success,
    fontWeight: '600',
  },
  faceNotDetectedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: `${colors.error}20`,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    marginTop: spacing.md,
    gap: spacing.xs,
  },
  faceNotDetectedText: {
    ...typography.caption,
    color: colors.error,
    fontWeight: '600',
  },
  cameraContainer: {
    height: 350,
    position: 'relative',
  },
  camera: {
    flex: 1,
  },
  cameraOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  faceGuide: {
    width: 200,
    height: 260,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.5)',
    borderRadius: 100,
  },
  captureButton: {
    position: 'absolute',
    bottom: 20,
    alignSelf: 'center',
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 4,
    borderColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureInner: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#FFFFFF',
  },
  closeCameraBtn: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  openCameraButton: {
    padding: spacing.xxxl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  openCameraText: {
    ...typography.h4,
    color: colors.primary,
    marginTop: spacing.md,
  },
  openCameraHint: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
  submitContainer: {
    marginTop: spacing.lg,
    paddingBottom: spacing.xl,
  },
});
