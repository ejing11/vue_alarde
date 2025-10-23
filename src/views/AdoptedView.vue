<script>
export default {
    data() {
        return {
            pets: JSON.parse(localStorage.getItem('adoptedPets')) || []
        }
    },
    methods: {
        removePet(id) {
            this.pets = this.pets.filter(p => p.id !== id);
            localStorage.setItem('adoptedPets', JSON.stringify(this.pets));
        },
        clearAll() {
            this.pets = [];
            localStorage.removeItem('adoptedPets');
        }
    }
}
</script>

<template>
    <div class="container mt-4">
        <h2>My Adopted Pets</h2>
        <ul class="list-group mt-3" v-if="pets.length">
            <li v-for="pet in pets" :key="pet.id"
                class="list-group-item d-flex justify-content-between align-items-center">
                <span>
                    <strong>{{ pet.name }}</strong> — {{ pet.type }}
                </span>
                <button @click="removePet(pet.id)" class="btn btn-sm btn-danger">Unadopt</button>
            </li>
        </ul>
        <p v-else class="text-muted text-white-50 mt-3">No adopted pets yet.</p>
        <button v-if="pets.length" @click="clearAll" class="btn btn-outline-secondary mt-3">
            Clear All
        </button>
    </div>
</template>
