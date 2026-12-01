import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Plus } from 'lucide-react-native';
import { Colors, Spacing, FontSize, BorderRadius } from '../../constants/theme';
import { useTasks } from '../../context/TaskContext';
import { useAuth } from '../../context/AuthContext';
import TaskListItem from '../../components/TaskListItem';

export default function HomeScreen() {
  const { tasks, toggleTaskCompletion, completedCount, pendingCount } = useTasks();
  const { userName } = useAuth();

  const todayPending = tasks.filter((t) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const d = new Date(t.deadline);
    return d >= today && d < tomorrow && t.status === 'pending';
  });

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.greeting}>Good morning, {userName}</Text>
          <Text style={styles.subtitle}>
            You have {todayPending.length} task{todayPending.length !== 1 ? 's' : ''} due today
          </Text>
        </View>

        <View style={styles.cardsRow}>
          <View style={[styles.summaryCard, { backgroundColor: '#1F3B1F' }]}>
            <Text style={[styles.cardNumber, { color: Colors.success }]}>{completedCount}</Text>
            <Text style={styles.cardLabel}>Completed</Text>
            <Text style={styles.cardSubtext}>this week</Text>
          </View>
          <View style={[styles.summaryCard, { backgroundColor: '#3B2F1F' }]}>
            <Text style={[styles.cardNumber, { color: Colors.warning }]}>{pendingCount}</Text>
            <Text style={styles.cardLabel}>Pending</Text>
            <Text style={styles.cardSubtext}>tasks left</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Today's tasks</Text>

        {todayPending.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No tasks due today</Text>
          </View>
        ) : (
          todayPending.map((task) => (
            <TaskListItem key={task.id} task={task} onToggle={toggleTaskCompletion} />
          ))
        )}
      </ScrollView>

      <TouchableOpacity style={styles.fab} onPress={() => router.push('/new-task')}>
        <Plus color={Colors.white} size={28} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    flex: 1,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.xl + 20,
  },
  header: {
    marginBottom: Spacing.lg,
  },
  greeting: {
    fontSize: FontSize.xl,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  cardsRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  summaryCard: {
    flex: 1,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
  },
  cardNumber: {
    fontSize: FontSize.xxl,
    fontWeight: 'bold',
    marginBottom: Spacing.xs,
  },
  cardLabel: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  cardSubtext: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  emptyState: {
    alignItems: 'center',
    marginTop: Spacing.xl,
  },
  emptyText: {
    color: Colors.textMuted,
    fontSize: FontSize.md,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
});
