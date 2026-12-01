import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Switch,
  ScrollView,
  Modal,
  FlatList,
  StyleSheet,
} from 'react-native';
import { router } from 'expo-router';
import { Calendar, BookOpen, Paperclip, X } from 'lucide-react-native';
import { Colors, Spacing, FontSize, BorderRadius } from '../constants/theme';
import { useTasks } from '../context/TaskContext';
import { Priority } from '../types';
import PrioritySelector from '../components/PrioritySelector';

const subjects = [
  'Data Structures & Algorithms',
  'Operating Systems',
  'Database Systems',
  'Computer Networks',
  'Software Engineering',
  'Artificial Intelligence',
  'Web Development',
  'Machine Learning',
  'Cybersecurity',
  'Programming Languages',
  'Computer Architecture',
  'Theory of Computation',
  'Other',
];

const datePresets = [
  { label: 'Today', getDate: () => new Date() },
  { label: 'Tomorrow', getDate: () => new Date(new Date().setDate(new Date().getDate() + 1)) },
  { label: 'In 3 days', getDate: () => new Date(new Date().setDate(new Date().getDate() + 3)) },
  { label: 'In a week', getDate: () => new Date(new Date().setDate(new Date().getDate() + 7)) },
  { label: 'Next month', getDate: () => new Date(new Date().setMonth(new Date().getMonth() + 1)) },
];

export default function NewTaskScreen() {
  const { addTask } = useTasks();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [subject, setSubject] = useState('Mathematics');
  const [deadline, setDeadline] = useState(
    new Date(new Date().setDate(new Date().getDate() + 1))
  );
  const [priority, setPriority] = useState<Priority>('medium');
  const [reminder, setReminder] = useState(true);
  const [notifications, setNotifications] = useState(false);
  const [showSubjectPicker, setShowSubjectPicker] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleSave = () => {
    if (!title.trim()) return;
    addTask({
      title: title.trim(),
      description,
      subject,
      deadline,
      priority,
      reminder,
      notifications,
    });
    router.back();
  };

  const formatDate = (date: Date) => {
    const months = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
    ];
    return `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>New Task</Text>
        <TouchableOpacity onPress={handleSave}>
          <Text style={[styles.saveText, !title.trim() && styles.saveDisabled]}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.form} showsVerticalScrollIndicator={false}>
        <TextInput
          style={styles.titleInput}
          placeholder="Math Assignment Ch. 5"
          placeholderTextColor={Colors.textMuted}
          value={title}
          onChangeText={setTitle}
        />

        <TextInput
          style={styles.descriptionInput}
          placeholder="Add a description..."
          placeholderTextColor={Colors.textMuted}
          value={description}
          onChangeText={setDescription}
          multiline
          textAlignVertical="top"
        />

        <View style={styles.row}>
          <TouchableOpacity
            style={styles.pickerButton}
            onPress={() => setShowSubjectPicker(true)}
          >
            <BookOpen color={Colors.textSecondary} size={18} />
            <Text style={styles.pickerText} numberOfLines={1}>
              {subject}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.pickerButton}
            onPress={() => setShowDatePicker(true)}
          >
            <Calendar color={Colors.textSecondary} size={18} />
            <Text style={styles.pickerText} numberOfLines={1}>
              {formatDate(deadline)}
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>Priority</Text>
        <PrioritySelector value={priority} onChange={setPriority} />

        <View style={styles.togglesSection}>
          <View style={styles.toggleRow}>
            <Text style={styles.toggleLabel}>Set reminder</Text>
            <Switch
              value={reminder}
              onValueChange={setReminder}
              trackColor={{ false: Colors.border, true: Colors.accent }}
              thumbColor={Colors.white}
            />
          </View>
          <View style={styles.toggleRow}>
            <Text style={styles.toggleLabel}>Notifications</Text>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: Colors.border, true: Colors.accent }}
              thumbColor={Colors.white}
            />
          </View>
        </View>

        <TouchableOpacity style={styles.attachButton}>
          <Paperclip color={Colors.textMuted} size={20} />
          <Text style={styles.attachText}>Attach file (optional)</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.createButton} onPress={handleSave}>
          <Text style={styles.createText}>Create Task</Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal visible={showSubjectPicker} transparent animationType="slide">
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowSubjectPicker(false)}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Subject</Text>
              <TouchableOpacity onPress={() => setShowSubjectPicker(false)}>
                <X color={Colors.textMuted} size={24} />
              </TouchableOpacity>
            </View>
            <FlatList
              data={subjects}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.subjectItem,
                    item === subject && styles.subjectItemActive,
                  ]}
                  onPress={() => {
                    setSubject(item);
                    setShowSubjectPicker(false);
                  }}
                >
                  <Text
                    style={[
                      styles.subjectItemText,
                      item === subject && styles.subjectItemTextActive,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>

      <Modal visible={showDatePicker} transparent animationType="slide">
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowDatePicker(false)}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Deadline</Text>
              <TouchableOpacity onPress={() => setShowDatePicker(false)}>
                <X color={Colors.textMuted} size={24} />
              </TouchableOpacity>
            </View>
            <FlatList
              data={datePresets}
              keyExtractor={(item) => item.label}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.dateItem,
                    item.getDate().toDateString() === deadline.toDateString() && styles.dateItemActive,
                  ]}
                  onPress={() => {
                    setDeadline(item.getDate());
                    setShowDatePicker(false);
                  }}
                >
                  <Text
                    style={[
                      styles.dateItemLabel,
                      item.getDate().toDateString() === deadline.toDateString() && styles.dateItemLabelActive,
                    ]}
                  >
                    {item.label}
                  </Text>
                  <Text
                    style={[
                      styles.dateItemValue,
                      item.getDate().toDateString() === deadline.toDateString() && styles.dateItemLabelActive,
                    ]}
                  >
                    {formatDate(item.getDate())}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.xl + 10,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  cancelText: {
    color: Colors.textSecondary,
    fontSize: FontSize.md,
  },
  headerTitle: {
    color: Colors.textPrimary,
    fontSize: FontSize.lg,
    fontWeight: '600',
  },
  saveText: {
    color: Colors.accent,
    fontSize: FontSize.md,
    fontWeight: '600',
  },
  saveDisabled: {
    opacity: 0.4,
  },
  form: {
    flex: 1,
    padding: Spacing.md,
  },
  titleInput: {
    color: Colors.textPrimary,
    fontSize: FontSize.lg,
    fontWeight: '600',
    backgroundColor: Colors.inputBackground,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: Spacing.md,
  },
  descriptionInput: {
    color: Colors.textPrimary,
    fontSize: FontSize.md,
    backgroundColor: Colors.inputBackground,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    minHeight: 100,
    marginBottom: Spacing.md,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  pickerButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.inputBackground,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  pickerText: {
    color: Colors.textPrimary,
    fontSize: FontSize.sm,
    flex: 1,
  },
  label: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
    fontWeight: '500',
    marginBottom: Spacing.sm,
  },
  togglesSection: {
    backgroundColor: Colors.cardBackground,
    borderRadius: BorderRadius.md,
    marginTop: Spacing.lg,
    marginBottom: Spacing.md,
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
  },
  toggleLabel: {
    color: Colors.textPrimary,
    fontSize: FontSize.md,
  },
  attachButton: {
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderStyle: 'dashed',
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  attachText: {
    color: Colors.textMuted,
    fontSize: FontSize.md,
  },
  createButton: {
    backgroundColor: Colors.accent,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    alignItems: 'center',
    marginBottom: Spacing.xxl,
  },
  createText: {
    color: Colors.white,
    fontSize: FontSize.md,
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: Colors.overlay,
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.backgroundSecondary,
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
    paddingBottom: Spacing.xl,
    maxHeight: '60%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  modalTitle: {
    color: Colors.textPrimary,
    fontSize: FontSize.lg,
    fontWeight: '600',
  },
  subjectItem: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  subjectItemActive: {
    backgroundColor: Colors.accent + '20',
  },
  subjectItemText: {
    color: Colors.textPrimary,
    fontSize: FontSize.md,
  },
  subjectItemTextActive: {
    color: Colors.accent,
    fontWeight: '600',
  },
  dateItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  dateItemActive: {
    backgroundColor: Colors.accent + '20',
  },
  dateItemLabel: {
    color: Colors.textPrimary,
    fontSize: FontSize.md,
  },
  dateItemValue: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
  },
  dateItemLabelActive: {
    color: Colors.accent,
    fontWeight: '600',
  },
});
