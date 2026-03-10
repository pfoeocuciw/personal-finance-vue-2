import { computed, reactive } from 'vue';

const state = reactive({
  sidebarOpen: true,
  pageTitle: 'Дашборд',
  notifications: [] as string[],
});

export const useUiStore = () => {
  const notification = computed(() => state.notifications.at(-1) ?? '');

  const setTitle = (title: string) => {
    state.pageTitle = title;
  };

  const toggleSidebar = () => {
    state.sidebarOpen = !state.sidebarOpen;
  };

  const pushMessage = (message: string) => {
    state.notifications.push(message);
    window.setTimeout(() => {
      state.notifications.shift();
    }, 2500);
  };

  return {
    state,
    notification,
    setTitle,
    toggleSidebar,
    pushMessage,
  };
};
