import { Colors } from '@/constants/styles';
import { TodoProvider } from '@/contexts/TodoContext';
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <TodoProvider>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: Colors.background,
          },
          headerTintColor: Colors.text,
          headerTitleStyle: {
            fontWeight: '600',
          },
          contentStyle: {
            backgroundColor: Colors.background,
          },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false, title: "Yapılacaklar" }} />
        <Stack.Screen 
          name="todo/[id]"
          options={{ 
            title: 'Todo Detayı',
          }}
        />
      </Stack>
    </TodoProvider>
  );
}
