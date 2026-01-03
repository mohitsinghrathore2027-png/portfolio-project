import { ScrollView, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

interface Degree {
  id: number;
  title: string;
  institution: string;
  year: string;
  description: string;
  courses: string[];
}

const degrees: Degree[] = [
  {
    id: 1,
    title: 'Bachelor of Science in Computer Science',
    institution: 'Technology University',
    year: '2018 - 2022',
    description: 'Comprehensive study of computer science fundamentals, algorithms, software engineering, and full-stack development.',
    courses: ['Data Structures', 'Algorithms', 'Database Systems', 'Web Development', 'Mobile Programming', 'Computer Networks']
  },
  {
    id: 2,
    title: 'Master of Science in Software Engineering',
    institution: 'Advanced Tech Institute',
    year: '2022 - 2024',
    description: 'Advanced coursework in software architecture, cloud computing, DevOps, and enterprise application development.',
    courses: ['Software Architecture', 'Cloud Computing', 'DevOps & CI/CD', 'Microservices', 'System Design', 'Advanced Databases']
  },
  {
    id: 3,
    title: 'Professional Certificate in React & React Native',
    institution: 'Online Learning Platform',
    year: '2024',
    description: 'Specialized certification in modern JavaScript frameworks and mobile development with React Native and Expo.',
    courses: ['React Fundamentals', 'React Hooks & Context', 'React Native Basics', 'Expo Framework', 'State Management', 'Performance Optimization']
  }
];

export default function EducationScreen() {
  return (
    <ScrollView style={styles.container}>
      <ThemedView style={styles.headerContainer}>
        <ThemedText type="title">Education</ThemedText>
        <ThemedText style={styles.subtitle}>My qualifications and certifications</ThemedText>
      </ThemedView>

      {degrees.map((degree) => (
        <ThemedView key={degree.id} style={styles.degreeCard}>
          <ThemedView style={styles.degreeHeader}>
            <ThemedText type="subtitle" style={styles.degreeTitle}>
              {degree.title}
            </ThemedText>
            <ThemedText style={styles.year}>{degree.year}</ThemedText>
          </ThemedView>
          
          <ThemedText type="defaultSemiBold" style={styles.institution}>
            🎓 {degree.institution}
          </ThemedText>
          
          <ThemedText style={styles.description}>
            {degree.description}
          </ThemedText>
          
          <ThemedView style={styles.coursesSection}>
            <ThemedText type="defaultSemiBold" style={styles.coursesTitle}>
              Key Courses:
            </ThemedText>
            <ThemedText style={styles.coursesList}>
              {degree.courses.join(' • ')}
            </ThemedText>
          </ThemedView>
        </ThemedView>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  headerContainer: {
    paddingVertical: 16,
    marginBottom: 20,
  },
  subtitle: {
    marginTop: 8,
    opacity: 0.7,
  },
  degreeCard: {
    padding: 16,
    marginBottom: 16,
    borderRadius: 12,
    gap: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  degreeHeader: {
    gap: 4,
  },
  degreeTitle: {
    marginBottom: 4,
  },
  year: {
    fontSize: 12,
    opacity: 0.6,
    fontWeight: '600',
  },
  institution: {
    fontSize: 14,
    color: '#007AFF',
  },
  description: {
    lineHeight: 20,
    opacity: 0.85,
  },
  coursesSection: {
    marginTop: 8,
    gap: 6,
  },
  coursesTitle: {
    fontSize: 12,
    opacity: 0.8,
  },
  coursesList: {
    fontSize: 12,
    lineHeight: 18,
    opacity: 0.7,
  },
});
