/** @type { import('@storybook/vue3-vite').Preview } */
import { setup } from '@storybook/vue3';
import Antd from 'ant-design-vue';
import 'ant-design-vue/dist/reset.css';

setup((app) => {
  app.use(Antd);
  app.component('router-link', {
    props: ['to'],
    template: '<a :href="to" @click.prevent><slot /></a>'
  });
});

const preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: "todo"
    }
  },
};

export default preview;