import { Navbar } from './components/Navbar/Navbar';
import { Hero } from './components/Hero/Hero';
import { WhatYouGet } from './components/WhatYouGet/WhatYouGet';
import { RecipeFormat } from './components/RecipeFormat/RecipeFormat';
import { TableOfContents } from './components/TableOfContents/TableOfContents';
import { SampleRecipe } from './components/SampleRecipe/SampleRecipe';
import { CloseCTA } from './components/CloseCTA/CloseCTA';
import { Footer } from './components/Footer/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhatYouGet />
        <RecipeFormat />
        <TableOfContents />
        <SampleRecipe />
        <CloseCTA />
      </main>
      <Footer />
    </>
  );
}

export default App;
