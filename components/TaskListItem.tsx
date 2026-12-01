import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Circle, CheckCircle2 } from 'lucide-react-native';
import { Colors, Spacing, FontSize, BorderRadius } from '../constants/theme';
import { Task } from '../types';
import { getDeadlineText } from '../utils/date';

interface TaskListItemProps {
  task: Task;
  onToggle: (id: string) => void;
}

export default function TaskListItem({ task, onToggle }: TaskListItemProps) {
  const priorityColor =
    task.priority === 'high'
      ? Colors.priorityHigh
      : task.priority === 'medium'
        ? Colors.priorityMedium
        : Colors.priorityLow;

  return (
    <View style={styles.container}>
      <View style={[styles.priorityDot, { backgroundColor: priorityColor }]} />
      <View style={styles.content}>
        <Text
          style={[styles.title, task.status === 'completed' && styles.completedTitle]}
          numberOfLines={1}
        >
          {task.title}
        </Text>
        <Text style={styles.deadline}>{getDeadlineText(task.deadline)}</Text>
      </View>
      <TouchableOpacity onPress={() => onToggle(task.id)} style={styles.checkbox}>
        {task.status === 'completed' ? (
          <CheckCircle2 color={Colors.accent} size={24} />
        ) : (
          <Circle color={Colors.textMuted} size={24} />
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.cardBackground,
    borderRadius: BorderRadius.md,
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  priorityDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: Spacing.sm,
  },
  content: {
    flex: 1,
  },
  title: {
    color: Colors.textPrimary,
    fontSize: FontSize.md,
    fontWeight: '600',
  },
  completedTitle: {
    textDecorationLine: 'line-through',
    color: Colors.textMuted,
  },
  deadline: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
    marginTop: 2,
  },
  checkbox: {
    padding: Spacing.xs,
    marginLeft: Spacing.sm,
  },
});
