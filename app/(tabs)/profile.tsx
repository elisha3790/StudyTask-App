import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Switch,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';
import { Moon, Bell, Shield, Settings, ChevronRight, LogOut, Edit3 } from 'lucide-react-native';
import { Colors, Spacing, FontSize, BorderRadius } from '../../constants/theme';
import { useAuth } from '../../context/AuthContext';

export default function ProfileScreen() {
  const { user, userName, setUserName, logout } = useAuth();
  const [darkMode, setDarkMode] = useState(true);
  const [notifEnabled, setNotifEnabled] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(userName);

  const email = user?.email || 'ahmed.khan@university.edu';
  const initials = userName.slice(0, 2).toUpperCase();

  const handleSaveName = () => {
    if (editValue.trim()) {
      setUserName(editValue.trim());
    }
    setEditing(false);
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
      router.replace('/sign-in');
    } catch {
      setLoggingOut(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
      </View>

      <View style={styles.avatarBlock}>
        <View style={styles.avatar}>
          <Text style={styles.avatarInitials}>{initials}</Text>
        </View>
        {editing ? (
          <View style={styles.nameEditRow}>
            <TextInput
              style={styles.nameInput}
              value={editValue}
              onChangeText={setEditValue}
              onBlur={handleSaveName}
              onSubmitEditing={handleSaveName}
              autoFocus
              selectTextOnFocus
            />
            <TouchableOpacity onPress={handleSaveName}>
              <Text style={styles.saveNameText}>Save</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity style={styles.nameRow} onPress={() => { setEditValue(userName); setEditing(true); }}>
            <Text style={styles.userName}>{userName}</Text>
            <Edit3 color={Colors.textMuted} size={16} />
          </TouchableOpacity>
        )}
        <Text style={styles.userEmail}>{email}</Text>
      </View>

      <Text style={styles.sectionTitle}>PREFERENCES</Text>

      <View style={styles.preferencesCard}>
        <View style={styles.prefRow}>
          <Moon color={Colors.textSecondary} size={20} />
          <Text style={styles.prefLabel}>Dark mode</Text>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: Colors.border, true: Colors.accent }}
            thumbColor={Colors.white}
          />
        </View>
        <View style={styles.divider} />
        <View style={styles.prefRow}>
          <Bell color={Colors.textSecondary} size={20} />
          <Text style={styles.prefLabel}>Notifications</Text>
          <Switch
            value={notifEnabled}
            onValueChange={setNotifEnabled}
            trackColor={{ false: Colors.border, true: Colors.accent }}
            thumbColor={Colors.white}
          />
        </View>
        <View style={styles.divider} />
        <TouchableOpacity style={styles.prefRow}>
          <Shield color={Colors.textSecondary} size={20} />
          <Text style={styles.prefLabel}>Privacy</Text>
          <ChevronRight color={Colors.textMuted} size={20} />
        </TouchableOpacity>
        <View style={styles.divider} />
        <TouchableOpacity style={styles.prefRow}>
          <Settings color={Colors.textSecondary} size={20} />
          <Text style={styles.prefLabel}>App settings</Text>
          <ChevronRight color={Colors.textMuted} size={20} />
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={handleLogout}
        disabled={loggingOut}
      >
        {loggingOut ? (
          <ActivityIndicator color={Colors.error} size="small" />
        ) : (
          <>
            <LogOut color={Colors.error} size={20} />
            <Text style={styles.logoutText}>Log out</Text>
          </>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.xl + 20,
    paddingBottom: Spacing.md,
  },
  title: {
    fontSize: FontSize.xl,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  avatarBlock: {
    alignItems: 'center',
    paddingVertical: Spacing.lg,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  avatarInitials: {
    color: Colors.white,
    fontSize: FontSize.xxl,
    fontWeight: 'bold',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: 4,
  },
  nameEditRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: 4,
  },
  nameInput: {
    color: Colors.textPrimary,
    fontSize: FontSize.lg,
    fontWeight: '600',
    backgroundColor: Colors.inputBackground,
    borderRadius: BorderRadius.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderWidth: 1,
    borderColor: Colors.accent,
    minWidth: 150,
    textAlign: 'center',
  },
  saveNameText: {
    color: Colors.accent,
    fontSize: FontSize.sm,
    fontWeight: '600',
  },
  userName: {
    color: Colors.textPrimary,
    fontSize: FontSize.lg,
    fontWeight: '600',
    marginBottom: 4,
  },
  userEmail: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
  },
  sectionTitle: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    fontWeight: '600',
    letterSpacing: 1,
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.sm,
    marginTop: Spacing.md,
  },
  preferencesCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: BorderRadius.md,
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.lg,
  },
  prefRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    gap: Spacing.md,
  },
  prefLabel: {
    flex: 1,
    color: Colors.textPrimary,
    fontSize: FontSize.md,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginHorizontal: Spacing.md,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    marginHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.error,
  },
  logoutText: {
    color: Colors.error,
    fontSize: FontSize.md,
    fontWeight: '600',
  },
});
