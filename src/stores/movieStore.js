import { defineStore } from "pinia"


export const useMovieStore = defineStore('movieStore', {
    state: () => ({
        movies: [
            {
                id: 1,
                original_title: "Spider-man",
                release_date: "2020-05-01",
                is_watched: false,
            },
            {
                id: 1,
                original_title: "Batman",
                release_date: "2020-01-20",
                is_watched: true,
            },
        ]
    })
})