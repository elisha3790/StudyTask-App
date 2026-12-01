import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Circle, CheckCircle2 } from 'lucide-react-native';
import { Colors, Spacing, FontSize, BorderRadius } from '../constants/theme';
import { Task } from '../types';
import { formatDate } from '../utils/date';

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
}

export default function TaskCard({ task, onToggle }: TaskCardProps) {
  const priorityColor =
    task.priority === 'high'
      ? Colors.priorityHigh
      : task.priority === 'medium'
        ? Colors.priorityMedium
        : Colors.priorityLow;

  const priorityBgColor =
    task.priority === 'high' ? '#3B1F1F' : task.priority === 'medium' ? '#3B2F1F' : '#1F3B1F';

  const priorityTextColor =
    task.priority === 'high'
      ? Colors.priorityHigh
      : task.priority === 'medium'
        ? Colors.priorityMedium
        : Colors.priorityLow;

  return (
    <View style={[styles.card, { borderLeftColor: priorityColor }]}>
      <View style={styles.cardContent}>
        <Text style={[styles.title, task.status === 'completed' && styles.completedTitle]} numberOfLines={1}>
          {task.title}
        </Text>
        <Text style={styles.subject}>{task.subject}</Text>
        <View style={styles.footer}>
          <Text style={styles.deadline}>Due {formatDate(task.deadline)}</Text>
          <View style={[styles.priorityBadge, { backgroundColor: priorityBgColor }]}>
            <Text style={[styles.priorityText, { color: priorityTextColor }]}>
              {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
            </Text>
          </View>
        </View>
      </View>
      <TouchableOpacity onPress={() => onToggle(task.id)} style={styles.checkbox}>
        {task.status === 'completed' ? (
          <CheckCircle2 color={Colors.accent} size={28} />
        ) : (
          <Circle color={Colors.textMuted} size={28} />
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.cardBackground,
    borderRadius: BorderRadius.md,
    borderLeftWidth: 4,
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  cardContent: {
    flex: 1,
    marginRight: Spacing.sm,
  },
  title: {
    color: Colors.textPrimary,
    fontSize: FontSize.md,
    fontWeight: '600',
    marginBottom: 2,
  },
  completedTitle: {
    textDecorationLine: 'line-through',
    color: Colors.textMuted,
  },
  subject: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
    marginBottom: Spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  deadline: {
    color: Colors.textMuted,
    fontSize: FontSize.xs,
  },
  priorityBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  priorityText: {
    fontSize: FontSize.xs,
    fontWeight: '600',
  },
  checkbox: {
    padding: Spacing.xs,
  },
});
