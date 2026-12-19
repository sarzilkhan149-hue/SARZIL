/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { Navbar } from './components/Navbar';
import { Process } from './components/Process';
import { SelectedWork } from './components/SelectedWork';
import { Services } from './components/Services';

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Marquee />
      <main>
        <About />
        <Services />
        <SelectedWork />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
