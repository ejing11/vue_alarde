<script setup>
import { ref } from 'vue';
import PetCard from './PetCard.vue';

const props = defineProps({
    pets: Array
});

const adoptedPets = ref(JSON.parse(localStorage.getItem('adoptedPets')) || []);
const message = ref('');

function handleAdopt(pet) {
    if (!adoptedPets.value.find(p => p.id === pet.id)) {
        adoptedPets.value.push(pet);
        localStorage.setItem('adoptedPets', JSON.stringify(adoptedPets.value));
        showMessage(`You adopted ${pet.name}! 🐾`);
    } else {
        showMessage(`${pet.name} is already adopted!`);
    }
}

function showMessage(text) {
    message.value = text;
    setTimeout(() => message.value = '', 3000);
}
</script>

<template>
    <div>
        <div v-if="message" class="alert alert-success text-center">{{ message }}</div>
        <div class="row">
            <PetCard v-for="pet in pets" :key="pet.id" :pet="pet" @adopt-pet="handleAdopt" />
        </div>
    </div>
</template>
