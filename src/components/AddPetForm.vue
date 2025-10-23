<script>
export default {
    data() {
        return {
            name: '',
            type: ''
        }
    },
    methods: {
        handleSubmit() {
            if (!this.name || !this.type) {
                alert('Please fill out all fields.');
                return;
            }

            const pet = { id: Date.now(), name: this.name, type: this.type };
            let pets = JSON.parse(localStorage.getItem('adoptedPets')) || [];
            pets.push(pet);
            localStorage.setItem('adoptedPets', JSON.stringify(pets));

            alert(`${this.name} added to your adopted pets!`);
            this.name = this.type = '';
        }
    }
}
</script>

<template>
    <div class="container mt-4">
        <h3>Add a Custom Pet</h3>
        <form @submit.prevent="handleSubmit">
            <div class="mb-3">
                <label>Pet Name</label>
                <input v-model="name" class="form-control" />
            </div>
            <div class="mb-3">
                <label>Pet Type</label>
                <select v-model="type" class="form-select">
                    <option disabled value="">Select type</option>
                    <option>Dog</option>
                    <option>Cat</option>
                    <option>Other</option>
                </select>
            </div>
            <button type="submit" class="btn btn-primary w-100">Add Pet</button>
        </form>
    </div>
</template>
