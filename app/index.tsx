import { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Check, FileText } from 'lucide-react-native';
import { Colors, FontSize, Spacing, BorderRadius } from '../constants/theme';
import { useAuth } from '../context/AuthContext';

export default function SplashScreen() {
  const { user, loading } = useAuth();

  useEffect(() => {
    // Wait for animation and Firebase Auth loading
    const timer = setTimeout(() => {
      if (!loading) {
        if (user) {
          router.replace('/(tabs)/home');
        } else {
          router.replace('/sign-in');
        }
      }
    }, 2500);
    
    // If auth state changes after the timer finished, handle it gracefully
    if (!loading && timer) {
       // but we mostly rely on the timer for the splash effect.
    }

    return () => clearTimeout(timer);
  }, [user, loading]);

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <View style={styles.logo}>
          <Check color={Colors.white} size={44} strokeWidth={3} />
          <View style={styles.cornerCircle}>
            <FileText color={Colors.white} size={14} strokeWidth={2.5} />
          </View>
        </View>
      </View>
      <Text style={styles.title}>StudyTask</Text>
      <Text style={styles.subtitle}>Stay on top of everything</Text>
      <View style={styles.pagination}>
        <View style={[styles.dot, styles.dotActive]} />
        <View style={[styles.dot, styles.dotInactive]} />
        <View style={[styles.dot, styles.dotInactive]} />
        <View style={[styles.dot, styles.dotInactive]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: Spacing.lg,
  },
  logo: {
    width: 110,
    height: 110,
    borderRadius: BorderRadius.xl,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  cornerCircle: {
    position: 'absolute',
    top: 14,
    right: 14,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(255,255,255,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: FontSize.title,
    fontWeight: 'bold',
    color: Colors.white,
    marginBottom: Spacing.sm,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: FontSize.md,
    color: 'rgba(255,255,255,0.7)',
  },
  pagination: {
    position: 'absolute',
    bottom: 60,
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  dotActive: {
    backgroundColor: Colors.white,
    width: 24,
  },
  dotInactive: {
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
});
