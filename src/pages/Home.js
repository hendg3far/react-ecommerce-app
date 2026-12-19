import CategoryList from "../components/home/CategoryList";
import CTA from "../components/home/CTA";
import FeaturedProducts from "../components/home/FeaturedProducts";
import Hero from "../components/home/Hero";

function Home() {
  return (
    <div className="space-y-10">
      <Hero />
      <CategoryList />
      <FeaturedProducts title="Top rated products" sortBy="rating" />
      <CTA />
      <FeaturedProducts
        title="Biggest discounts"
        sortBy="discountPercentage"
        limit={4}
      />
    </div>
  );
}

export default Home;
