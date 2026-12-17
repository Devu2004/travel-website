import FeaturedPackages from '../../components/FeaturedPackages/FeaturedPackages'
import Hero from '../../components/Hero/Hero'
import PopularDestinations from '../../components/PopularDestinations/PopularDestinations'
import Story from '../../components/Story/Story'
import Testimonials from '../../components/Testimonials/Testimonials'

const Home = () => {
  return (
    <div>
      <Hero/>
      <Story/>
      <FeaturedPackages/>
      <PopularDestinations/>
      <Testimonials/>
    </div>
  )
}

export default Home
