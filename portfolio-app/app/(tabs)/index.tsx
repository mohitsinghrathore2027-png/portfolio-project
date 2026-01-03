import { ScrollView, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <ThemedView style={styles.headerContainer}>
        <ThemedText type="title">My Portfolio</ThemedText>
        <ThemedText type="subtitle" style={styles.subtitle}>Welcome to my professional portfolio</ThemedText>
      </ThemedView>

      <ThemedView style={styles.card}>
        <ThemedText type="subtitle">About Me</ThemedText>
        <ThemedText>
          I'm a passionate developer with a strong foundation in computer science and full-stack development. 
          I love creating innovative solutions and exploring new technologies.
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.card}>
        <ThemedText type="subtitle">Skills</ThemedText>
        <ThemedText>
          • React Native & React{"\n"}
          • TypeScript & JavaScript{"\n"}
          • Mobile App Development{"\n"}
          • Full Stack Development{"\n"}
          • UI/UX Design
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.card}>
        <ThemedText type="subtitle">Contact</ThemedText>
        <ThemedText>
          📧 Email: your.email@example.com{"\n"}
          💼 LinkedIn: linkedin.com/in/yourprofile{"\n"}
          🐙 GitHub: github.com/yourprofile
        </ThemedText>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  headerContainer: {
    paddingVertical: 20,
    paddingHorizontal: 16,
    marginBottom: 20,
    borderRadius: 12,
  },
  subtitle: {
    marginTop: 8,
    opacity: 0.7,
  },
  card: {
    padding: 16,
    marginBottom: 16,
    borderRadius: 12,
    gap: 8,
  },
});
