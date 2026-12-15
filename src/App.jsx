import "./App.css";

import Header from "./components/organisms/Header";
import Footer from "./components/organisms/Footer";
import ProductList from "./components/organisms/ProductList";
import PageLayout from "./components/templates/PageLayout";

import BagProvider from "./contexts/BagProvider";

function App() {
  return (
    <BagProvider>
      <PageLayout>
        <Header />

        <main className="content">
          <ProductList />
        </main>

        <Footer />
      </PageLayout>
    </BagProvider>
  );
}

export default App;
