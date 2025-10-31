import React from "react";
import "./GardeningEssentials.css";
import productImg1 from "../../assets/Product.png";
import productImg2 from "../../assets/product2.png";

const ProductSuggestions = () => {
  return (
    <div className="ProductSuggestions">
      <div className="Suggestions-left">
        <h2>Product Suggestions</h2>

        <p>
          Choosing the right gardening tools and products makes all the
          difference in maintaining a healthy and beautiful garden. Invest in
          quality essentials such as watering cans, pruning shears, gloves,
          hoes, and wheelbarrows for efficiency and durability. Don’t forget
          protective gear and organic pesticides to keep your plants safe from
          harmful pests while maintaining a natural balance in your garden.
        </p>

        <p>
          For more detailed recommendations, including gardening books and
          guides to help you grow your skills, click the link below to explore
          our curated article.
        </p>

        <a href="/articles" className="suggestion-link">
          Explore Gardening Book Recommendations
        </a>
      </div>

      <div className="Suggestions-right">
        <img
          src={productImg2}
          alt="Product suggestions"
          className="suggestions-img"
        />
      </div>
    </div>
  );
};

const GardeningEssentials = () => {
  const tools = [
    {
      id: 1,
      name: "Cutlass",
      description:
        "A versatile tool used for clearing weeds, cutting grass, and tilling soil in preparation for planting.",
      image: "/images/cutlass.jpg",
    },
    {
      id: 2,
      name: "Hoe",
      description:
        "Ideal for digging, shaping soil, removing weeds, and harvesting root crops.",
      image: "/images/hoe.jpg",
    },
    {
      id: 3,
      name: "Rake",
      description:
        "Used for gathering leaves, loosening soil, and leveling the surface after digging.",
      image: "/images/rake.jpg",
    },
    {
      id: 4,
      name: "Watering Can",
      description:
        "Essential for gently watering plants, especially young seedlings and potted plants.",
      image: "/images/wateringcan.jpg",
    },
    {
      id: 5,
      name: "Wheelbarrow",
      description:
        "Makes it easy to move soil, compost, and garden materials efficiently around the garden.",
      image: "/images/wheelbarrow.jpg",
    },
    {
      id: 6,
      name: "Garden Gloves",
      description:
        "Protects your hands from thorns, sharp tools, and dirt while working in the garden.",
      image: "/images/gloves.jpg",
    },
    {
      id: 7,
      name: "Spade",
      description:
        "A sturdy digging tool used for breaking up hard soil and transplanting plants.",
      image: "/images/spade.jpg",
    },
    {
      id: 8,
      name: "Pots/Containers",
      description:
        "VERY ESSENTIAL — A pot is used in farming for growing plants or seedlings in a controlled environment.",
      image: "/images/pots.jpg",
    },
    {
      id: 9,
      name: "Loamy soil",
      description:
        "Loamy soil is used for growing crops because it provides the perfect balance of moisture, air, and nutrients for healthy plant growth.",
      image: "/images/loamysoil.jpg",
    },
  ];

  return (
    <div className="gardening-essentials">
      <h2>Essential Gardening Tools</h2>
      <p className="intro-text">
        Explore the key tools every gardener needs to maintain a healthy and
        thriving garden.
      </p>

      <div className="tools-grid">
        {tools.map((tool) => (
          <div key={tool.id} className="tool-card">
            <img src={tool.image} alt={tool.name} />
            <div className="tool-info">
              <h3>{tool.name}</h3>
              <p>{tool.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="Techniques">
        <div className="Techniques-left">
          <img
            src={productImg1}
            alt="Gardening Tips"
            className="techniques-img"
          />
        </div>
        <div className="Techniques-right">
          <h2>Gardening Techniques and Tips</h2>
          <p>
            For better gardening results in small spaces, focus on using quality
            soil, proper watering, and good sunlight exposure. Choose the right
            plants for your climate, prune regularly, and use organic compost to
            enrich the soil. Practice crop rotation and container gardening to
            save space. Keep pests under control naturally and maintain
            consistent care to ensure healthy, thriving plants.
          </p>
        </div>
      </div>

      <ProductSuggestions />
    </div>
  );
};

export default GardeningEssentials;
