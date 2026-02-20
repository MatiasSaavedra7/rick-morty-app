import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { CharacterGrid } from "./components/CharacterGrid";
import { useSearchParams } from "react-router";
import { Pagination } from "./components/Pagination";
import { useCharacters } from "./hooks/useCharacters";

function App() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialPage = Number(searchParams.get("page")) || 1;
  const [currentPage, setCurrentPage] = useState(initialPage);
  const { data, error, loading } = useCharacters(currentPage);
  const { info, results } = data;
  const totalPages = info.pages;

  useEffect(() => {
    const page = Number(searchParams.get("page")) || 1;
    if (page !== currentPage) {
      setCurrentPage(page);
    }
  }, [searchParams]);

  function handlePageChange(page: number) {
    setSearchParams({ page: page.toString() });
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <>
      <Header />
      <main>
        <CharacterGrid data={results} loading={loading} error={error} />
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </main>
      <Footer />
    </>
  );
}

export default App;
