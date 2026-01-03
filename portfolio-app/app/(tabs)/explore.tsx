import { ScrollView, StyleSheet, View, Pressable } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

interface Project {
  id: number;
  title: string;
  description: string;
  tech: string;
  link: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce solution with React Native frontend and Node.js backend. Features include product catalog, shopping cart, and payment integration.',
    tech: 'React Native, Node.js, MongoDB, Stripe',
    link: 'github.com/yourprofile/ecommerce'
  },
  {
    id: 2,
    title: 'Weather App',
    description: 'Real-time weather application with location-based forecasting. Displays current conditions, hourly forecasts, and weather alerts with beautiful UI.',
    tech: 'React Native, OpenWeather API, Redux',
    link: 'github.com/yourprofile/weatherapp'
  },
  {
    id: 3,
    title: 'Task Management System',
    description: 'Collaborative task management app with real-time synchronization. Users can create projects, assign tasks, and track progress with team members.',
    tech: 'React Native, Firebase, TypeScript',
    link: 'github.com/yourprofile/taskmanager'
  }
];

export default function ProjectsScreen() {
  return (
    <ScrollView style={styles.container}>
      <ThemedView style={styles.headerContainer}>
        <ThemedText type="title">My Projects</ThemedText>
        <ThemedText style={styles.subtitle}>Check out my recent work</ThemedText>
      </ThemedView>

      {projects.map((project) => (
        <ThemedView key={project.id} style={styles.projectCard}>
          <ThemedText type="subtitle" style={styles.projectTitle}>
            {project.id}. {project.title}
          </ThemedText>
          <ThemedText style={styles.description}>
            {project.description}
          </ThemedText>
          <ThemedText type="defaultSemiBold" style={styles.techStack}>
            Tech: {project.tech}
          </ThemedText>
          <Pressable style={styles.link}>
            <ThemedText type="link">View on GitHub →</ThemedText>
          </Pressable>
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
  projectCard: {
    padding: 16,
    marginBottom: 16,
    borderRadius: 12,
    gap: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  projectTitle: {
    marginBottom: 8,
  },
  description: {
    lineHeight: 20,
  },
  techStack: {
    marginTop: 4,
    fontSize: 12,
    opacity: 0.8,
  },
  link: {
    marginTop: 8,
  },
});

const style = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
});
