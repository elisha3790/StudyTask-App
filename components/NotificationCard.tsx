import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { AlertTriangle, CheckCircle, Info } from 'lucide-react-native';
import { Colors, Spacing, FontSize, BorderRadius } from '../constants/theme';
import { Notification } from '../types';
import { timeAgo } from '../utils/date';

interface NotificationCardProps {
  notification: Notification;
  onPress?: () => void;
}

export default function NotificationCard({ notification, onPress }: NotificationCardProps) {
  const { icon: Icon, bg } =
    notification.type === 'deadline'
      ? { icon: AlertTriangle, bg: '#3B1F1F' }
      : notification.type === 'completed'
        ? { icon: CheckCircle, bg: '#1F3B1F' }
        : { icon: Info, bg: '#1F2B3B' };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.iconContainer, { backgroundColor: bg }]}>
        <Icon color={Colors.white} size={20} />
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{notification.title}</Text>
        <Text style={styles.body} numberOfLines={2}>
          {notification.body}
        </Text>
        <Text style={styles.time}>{timeAgo(notification.timestamp)}</Text>
      </View>
      {!notification.read && <View style={styles.unreadDot} />}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.cardBackground,
    borderRadius: BorderRadius.md,
    flexDirection: 'row',
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    alignItems: 'center',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  content: {
    flex: 1,
  },
  title: {
    color: Colors.textPrimary,
    fontSize: FontSize.sm,
    fontWeight: '600',
    marginBottom: 2,
  },
  body: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
    marginBottom: 2,
  },
  time: {
    color: Colors.textMuted,
    fontSize: FontSize.xs,
  },
  unreadDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.accent,
    marginLeft: Spacing.sm,
  },
});
