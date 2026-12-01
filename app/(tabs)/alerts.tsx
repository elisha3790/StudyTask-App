import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Colors, Spacing, FontSize } from '../../constants/theme';
import { useTasks } from '../../context/TaskContext';
import NotificationCard from '../../components/NotificationCard';

export default function AlertsScreen() {
  const { notifications, markNotificationRead } = useTasks();

  const sorted = [...notifications].sort(
    (a, b) => b.timestamp.getTime() - a.timestamp.getTime()
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Notifications</Text>
      </View>

      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        {sorted.map((notification) => (
          <NotificationCard
            key={notification.id}
            notification={notification}
            onPress={() => markNotificationRead(notification.id)}
          />
        ))}
      </ScrollView>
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
  list: {
    flex: 1,
    paddingHorizontal: Spacing.md,
  },
});
