import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors, Spacing, FontSize, BorderRadius } from '../constants/theme';
import { Priority } from '../types';

interface PrioritySelectorProps {
  value: Priority;
  onChange: (priority: Priority) => void;
}

const priorities: { key: Priority; label: string; color: string }[] = [
  { key: 'high', label: 'High', color: Colors.priorityHigh },
  { key: 'medium', label: 'Medium', color: Colors.priorityMedium },
  { key: 'low', label: 'Low', color: Colors.priorityLow },
];

export default function PrioritySelector({ value, onChange }: PrioritySelectorProps) {
  return (
    <View style={styles.container}>
      {priorities.map((p) => (
        <TouchableOpacity
          key={p.key}
          style={[
            styles.segment,
            value === p.key && { borderColor: p.color, backgroundColor: p.color + '20' },
          ]}
          onPress={() => onChange(p.key)}
        >
          <Text style={[styles.segmentText, value === p.key && { color: p.color, fontWeight: '700' }]}>
            {p.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  segment: {
    flex: 1,
    paddingVertical: Spacing.sm + 2,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
  },
  segmentText: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
    fontWeight: '500',
  },
});
