<script setup>
const props = defineProps({
    pet: Object
});
const emit = defineEmits(['adopt-pet']);

function adopt() {
    emit('adopt-pet', props.pet);
}
</script>

<template>
    <div class="col-md-4 mb-3">
        <div class="card text-center">
            <div class="card-body">
                <h5 class="card-title">{{ pet.name }}</h5>
                <span class="badge mb-2" :class="{
                    'bg-primary': pet.type === 'Dog',
                    'bg-warning': pet.type === 'Cat'
                }">
                    {{ pet.type }}
                </span>
                <button @click="adopt" class="btn btn-success w-100">
                    Adopt Me
                </button>
            </div>
        </div>
    </div>
</template>
