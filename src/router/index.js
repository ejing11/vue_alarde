import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import AdoptedView from '../views/AdoptedView.vue';
import AboutView from '../views/AboutView.vue';

const routes = [
    { path: '/', component: HomeView },
    { path: '/adopted', component: AdoptedView },
    { path: '/about', component: AboutView }
];

export default createRouter({
    history: createWebHistory(),
    routes,
});
