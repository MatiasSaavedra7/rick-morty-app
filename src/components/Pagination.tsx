interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {

  // Crear un array para generar la cantidad de páginas
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  // Validar si estamos en la primera o ultima página
  const isFirstPage = currentPage === 1;
  const isLastPage = currentPage === totalPages;

  // Funcion para retroceder de pagina
  function handlePrevPage(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    if (!isFirstPage) {
      onPageChange(currentPage - 1);
    }
  }

  // Funcion para avanzar de pagina
  function handleNextPage(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    if (!isLastPage) {
      onPageChange(currentPage + 1);
    }
  }

  // Funcion para cambiar de pagina
  function handlePageChange(
    event: React.MouseEvent<HTMLAnchorElement>,
    page: number,
  ) {
    event.preventDefault();
    onPageChange(page);
  }

  // Funcion para construir la URL con el numero de pagina
  function buildPageURL(page: number) {
    const url = new URL(window.location.href);
    url.searchParams.set("page", page.toString());
    return `${url.pathname}?${url.searchParams.toString()}`
  }

  return (
    <nav className="pagination">
      <a
        href={buildPageURL(currentPage - 1)}

        className={isFirstPage ? "disabled" : ""}
        onClick={handlePrevPage}
      >
        {"<"}
      </a>

      {pages.map((page) => (
        <a
          href={buildPageURL(page)}
          key={page}
          className={page === currentPage ? "active" : ""}
          onClick={(event) => handlePageChange(event, page)}
        >
          {page}
        </a>
      ))}

      <a
        href={buildPageURL(currentPage + 1)}

        className={isLastPage ? "disabled" : ""}
        onClick={handleNextPage}
      >
        {">"}
      </a>
    </nav>
  );
}
