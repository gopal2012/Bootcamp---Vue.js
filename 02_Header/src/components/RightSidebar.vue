<template>
  <button @click="sortData()">No Duplicate</button>
  <aside class="sidebar">
    <div class="blogCard" v-for="(card, index) in blogCards" :key="index">
      <img
        src="https://i.pinimg.com/1200x/cf/3e/18/cf3e18e48a2b46e8c4af2bfb391b19aa.jpg"
        alt="blogImg"
      />
      <h3>{{ card.title }}</h3>
      <p>{{ card.description }}</p>
    </div>
  </aside>
</template>

<script>
export default {
  data() {
    return {
      blogCards: [
        {
          title: "Travel Diaries",
          image:
            "https://via.placeholder.com/400x200.png?text=Moody+Travel+Header", // Replace with actual from Image 1
          description: "Exploring the mountains and valleys.",
        },
        {
          title: "Travel Diaries",
          image:
            "https://via.placeholder.com/400x200.png?text=Bright+Travel+Vector", // Replace with actual from Image 4
          description: "City lights and late-night adventures.",
        },
        {
          title: "Foodie Finds",
          image: "https://via.placeholder.com/400x200.png?text=Rich+Food+Photo", // Replace with actual from Image 2
          description: "Tasting the world's best street food.",
        },
        {
          title: "Tech Trends",
          image:
            "https://via.placeholder.com/400x200.png?text=Clean+Blog+Banner", // Replace with actual from Image 3
          description: "AI, robotics, and the future of work.",
        },
        {
          title: "Foodie Finds",
          image:
            "https://via.placeholder.com/400x200.png?text=Alternate+Food+Visual", // Optional: reuse or another placeholder
          description: "Desserts that look as good as they taste.",
        },
        {
          title: "Mindful Living",
          image:
            "https://via.placeholder.com/400x200.png?text=Clean+Blog+Banner", // Use same generic banner, e.g., Image 3
          description: "Meditation tips for busy professionals.",
        },
        {
          title: "Travel Diaries",
          image:
            "https://via.placeholder.com/400x200.png?text=Moody+Travel+Header", // Replace with actual from Image 1
          description: "Exploring the mountains and valleys.",
        },
        {
          title: "Travel Diaries",
          image:
            "https://via.placeholder.com/400x200.png?text=Bright+Travel+Vector", // Replace with actual from Image 4
          description: "City lights and late-night adventures.",
        },
        {
          title: "Foodie Finds",
          image: "https://via.placeholder.com/400x200.png?text=Rich+Food+Photo", // Replace with actual from Image 2
          description: "Tasting the world's best street food.",
        },
        {
          title: "Tech Trends",
          image:
            "https://via.placeholder.com/400x200.png?text=Clean+Blog+Banner", // Replace with actual from Image 3
          description: "AI, robotics, and the future of work.",
        },
        {
          title: "Foodie Finds",
          image:
            "https://via.placeholder.com/400x200.png?text=Alternate+Food+Visual", // Optional: reuse or another placeholder
          description: "Desserts that look as good as they taste.",
        },
        {
          title: "Mindful Living",
          image:
            "https://via.placeholder.com/400x200.png?text=Clean+Blog+Banner", // Use same generic banner, e.g., Image 3
          description: "Meditation tips for busy professionals.",
        },
      ],
      unicblog: [],
    };
  },
  methods: {
    sortData() {
      this.unicblog = []; // reset unique list each time

      for (let i = 0; i < this.blogCards.length; i++) {
        let isDuplicate = false;

        for (let j = 0; j < i; j++) {
          if (
            this.blogCards[j].title === this.blogCards[i].title &&
            this.blogCards[j].description === this.blogCards[i].description
          ) {
            isDuplicate = true;
            break;
          }
        }

        if (!isDuplicate) {
          this.unicblog.push(this.blogCards[i]);
        }
      }

      this.blogCards = this.unicblog;
    },
  },
};
</script>

<style scoped>
.sidebar {
  width: 300px; /* sidebar width */
  height: 100vh; /* full height of viewport */
  overflow-y: auto; /* vertical scrolling */
  background: #fafafa;
  padding: 15px;
  border-right: 1px solid #ddd;
  box-sizing: border-box;
}

/* Custom Scrollbar (WebKit browsers like Chrome, Edge, Safari) */
.sidebar::-webkit-scrollbar {
  width: 6px;
}

.sidebar::-webkit-scrollbar-track {
  background: #f0f0f0;
  border-radius: 10px;
}

.sidebar::-webkit-scrollbar-thumb {
  background: #bbb;
  border-radius: 10px;
}

.sidebar::-webkit-scrollbar-thumb:hover {
  background: #999;
}

/* Firefox scrollbar styling */
.sidebar {
  scrollbar-width: thin;
  scrollbar-color: #bbb #f0f0f0;
}

.blogCard {
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 15px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.blogCard:hover {
  transform: translateY(-3px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
}

.blogCard img {
  width: 100%;
  height: 140px;
  object-fit: cover;
}

.blogCard h3 {
  font-size: 1rem;
  margin: 10px 12px 5px;
  color: #333;
}

.blogCard p {
  font-size: 0.9rem;
  margin: 0 12px 12px;
  color: #555;
  line-height: 1.4;
}
</style>
