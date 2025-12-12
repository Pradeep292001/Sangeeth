const localSongs = [
    // --- Batch 1: Previous Hits ---
    {
        id: "t5",
        title: "Ramuloo Ramulaa",
        artist: "Anurag Kulkarni",
        album: "Ala Vaikunthapurramuloo",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
        cover: "https://upload.wikimedia.org/wikipedia/en/2/28/Ala_Vaikunthapurramuloo.jpeg",
        duration: "3:45"
    },
    {
        id: "t6",
        title: "Oo Antava Oo Oo Antava",
        artist: "Indravathi Chauhan",
        album: "Pushpa: The Rise",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
        cover: "https://upload.wikimedia.org/wikipedia/en/7/75/Pushpa_The_Rise.jpg",
        duration: "3:40"
    },
    {
        id: "t7",
        title: "Srivalli",
        artist: "Sid Sriram",
        album: "Pushpa: The Rise",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
        cover: "https://upload.wikimedia.org/wikipedia/en/7/75/Pushpa_The_Rise.jpg",
        duration: "3:55"
    },
    {
        id: "t8",
        title: "Saami Saami",
        artist: "Mounika Yadav",
        album: "Pushpa: The Rise",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
        cover: "https://upload.wikimedia.org/wikipedia/en/7/75/Pushpa_The_Rise.jpg",
        duration: "3:30"
    },
    {
        id: "t9",
        title: "Kalavathi",
        artist: "Sid Sriram",
        album: "Sarkaru Vaari Paata",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
        cover: "https://upload.wikimedia.org/wikipedia/en/9/9f/Sarkaru_Vaari_Paata.jpg",
        duration: "4:10"
    },
    {
        id: "t10",
        title: "Penny",
        artist: "Nakash Aziz",
        album: "Sarkaru Vaari Paata",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
        cover: "https://upload.wikimedia.org/wikipedia/en/9/9f/Sarkaru_Vaari_Paata.jpg",
        duration: "3:20"
    },
    {
        id: "t11",
        title: "Dhoom Dhaam",
        artist: "Mangli",
        album: "Dasara",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3",
        cover: "https://upload.wikimedia.org/wikipedia/en/4/4e/Dasara_film_poster.jpg",
        duration: "3:50"
    },
    {
        id: "t12",
        title: "Chamkeela Angeelesi",
        artist: "Ram Miriyala",
        album: "Dasara",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3",
        cover: "https://upload.wikimedia.org/wikipedia/en/4/4e/Dasara_film_poster.jpg",
        duration: "4:05"
    },
    {
        id: "t13",
        title: "Poonakaalu Loading",
        artist: "Ram Miriyala, Roll Rida",
        album: "Waltair Veerayya",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3",
        cover: "https://upload.wikimedia.org/wikipedia/en/7/74/Waltair_Veerayya.jpg",
        duration: "4:20"
    },
    {
        id: "t14",
        title: "Boss Party",
        artist: "Devi Sri Prasad",
        album: "Waltair Veerayya",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3",
        cover: "https://upload.wikimedia.org/wikipedia/en/7/74/Waltair_Veerayya.jpg",
        duration: "3:45"
    },
    {
        id: "t15",
        title: "Jai Balayya",
        artist: "Karthik",
        album: "Veera Simha Reddy",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3",
        cover: "https://upload.wikimedia.org/wikipedia/en/5/5e/Veera_Simha_Reddy.jpg",
        duration: "4:00"
    },

    // --- Batch 2: New Additions ---
    {
        id: "t16",
        title: "Kurchi Madathapetti",
        artist: "Thaman S, Sahithi Chaganti",
        album: "Guntur Kaaram",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3",
        cover: "https://upload.wikimedia.org/wikipedia/en/7/7e/Guntur_Kaaram.jpg",
        duration: "4:20"
    },
    {
        id: "t17",
        title: "Hukum",
        artist: "Anirudh Ravichander",
        album: "Jailer (Telugu)",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        cover: "https://upload.wikimedia.org/wikipedia/en/c/cb/Jailer_2023_Tamil_film_poster.jpg",
        duration: "3:30"
    },
    {
        id: "t18",
        title: "Naa Ready",
        artist: "Thalapathy Vijay",
        album: "Leo (Telugu)",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
        cover: "https://upload.wikimedia.org/wikipedia/en/d/d4/Leo_2023_poster.jpg",
        duration: "4:15"
    },
    {
        id: "t19",
        title: "Adiga Adiga",
        artist: "Sid Sriram",
        album: "Ninnu Kori",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
        cover: "https://upload.wikimedia.org/wikipedia/en/e/e0/Ninnu_Kori.jpg",
        duration: "3:40"
    },
    {
        id: "t20",
        title: "Mastaru Mastaru",
        artist: "Shweta Mohan",
        album: "Sir",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
        cover: "https://upload.wikimedia.org/wikipedia/en/5/58/Vaathi_poster.jpg",
        duration: "4:00"
    },
    {
        id: "t21",
        title: "Seeti Maar",
        artist: "Jaspreet Jasz",
        album: "DJ Duvvada Jagannadham",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
        cover: "https://upload.wikimedia.org/wikipedia/en/1/18/Duvvada_Jagannadham_poster.jpg",
        duration: "3:55"
    },
    {
        id: "t22",
        title: "Gundellonaa",
        artist: "Anirudh Ravichander",
        album: "Ori Devuda",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
        cover: "https://upload.wikimedia.org/wikipedia/en/c/c1/Ori_Devuda.jpg",
        duration: "3:25"
    },
    {
        id: "t23",
        title: "Pilla Chao",
        artist: "Rahul Nambiar",
        album: "Businessman",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
        cover: "https://upload.wikimedia.org/wikipedia/en/4/41/Businessman_poster.jpg",
        duration: "4:10"
    },
    {
        id: "t24",
        title: "Arabic Kuthu",
        artist: "Anirudh Ravichander",
        album: "Beast",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
        cover: "https://upload.wikimedia.org/wikipedia/en/8/8c/Beast_2022_poster.jpg",
        duration: "4:20"
    },
    {
        id: "t25",
        title: "Chitti",
        artist: "Pradeep Kumar",
        album: "Jathi Ratnalu",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
        cover: "https://upload.wikimedia.org/wikipedia/en/9/9c/Jathi_Ratnalu_poster.jpg",
        duration: "3:35"
    }
];

export const albums = [
    { id: 101, title: "From \"HanuMan\" [Telugu]", artist: "GowraHari", cover: "https://upload.wikimedia.org/wikipedia/en/c/c5/Hanu_Man_poster.jpg" },
    { id: 102, title: "Animal (Soundtrack)", artist: "Various Artists", cover: "https://upload.wikimedia.org/wikipedia/en/9/90/Animal_2023_film_poster.jpg" },
    { id: 103, title: "Arijit Singh Best", artist: "Arijit Singh", cover: "https://upload.wikimedia.org/wikipedia/en/6/6f/Arijit_Singh_Portrait.jpg" },
    { id: 104, title: "Lofi Beats", artist: "Spotify Studios", cover: "https://picsum.photos/200?random=10" },
];

export default localSongs;
