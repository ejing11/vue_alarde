<script setup>
import { ref, onMounted } from 'vue';
import PetList from '../components/PetList.vue';

const pets = ref([]);

onMounted(async () => {
    // Fetching random dog names (no images)
    const res = await fetch('https://dog.ceo/api/breeds/list/all');
    const data = await res.json();
    const allBreeds = Object.keys(data.message);
    pets.value = allBreeds.slice(0, 6).map((breed, i) => ({
        id: i + 1,
        name: breed.charAt(0).toUpperCase() + breed.slice(1),
        type: i % 2 === 0 ? 'Dog' : 'Cat'
    }));
});
</script>

<template>
    <div class="container mt-4">
        <h2 class="text-center mb-3">🐾 PetPals Adoption Center</h2>
        <PetList :pets="pets" />
    </div>
</template>
