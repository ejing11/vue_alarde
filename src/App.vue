<!-- <script setup lang="ts">
import RegistrationForm from './components/RegistrationForm.vue';

</script> -->

<!-- <script setup>
import HelloWorld from './components/HelloWorld.vue'
import TheWelcome from './components/TheWelcome.vue'
</script>

<template>
  <header>
    <img alt="Vue logo" class="logo" src="./assets/logo.svg" width="125" height="125" />

    <div class="wrapper">
      <HelloWorld msg="You didit! You didit! Hooray!!" />
    </div>
  </header>

  <main>
    <TheWelcome />
  </main>
</template>

<style scoped>
header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}
</style> -->

<template>
  <div>
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container">
        <a class="navbar-brand">🐾 PetPals</a>
        <div class="align-items-center d-flex gap-3">
          <router-link to="/" class="nav-link d-inline text-white">Home</router-link>
          <router-link to="/adopted" class="nav-link d-inline text-white">Adopted</router-link>
          <router-link to="/about" class="nav-link d-inline text-white">About</router-link>
        </div>
      </div>
    </nav>
    <router-view />
  </div>
</template>
