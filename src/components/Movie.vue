<script setup>
const props = defineProps({
    movie: {
        type: Object,
        required: true,
        default: () => {}
    }
})
</script>

<template>
    <div class="movie">
        <div class="movie__name">
            {{ movie.original_title }}({{ movie.release_date }})
        </div>
        <span class="movie__overview">{{ movie.overview }}</span>
        <div class="movie__buttons">
            <button class="movie__buttons-watched btn">
                <span v-if="!movie.isWatched">Watched</span>
                <span v-else>UnWatched</span>
            </button>
        </div>
        <button class="movie__btn-delete">
            delete
        </button>
    </div>
</template>