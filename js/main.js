import { makePost } from './post.js';

fetch('js/data.json')
    .then(res => res.json())
    .then(posts => posts.forEach(post => makePost(post)));
