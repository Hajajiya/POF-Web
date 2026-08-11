import { useMemo, useState, useEffect } from "react";
import { motion } from "framer-motion";

import Navbar from "./components/Navbar";
import FilterBar from "./components/FilterBar";
import CarCard from "./components/CarCard";

import { cars } from "./data/cars";

function App() {
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("All");

  const [currentPage, setCurrentPage] = useState(1);

  const carsPerPage = 9;


  const brands = [
    ...new Set(cars.map((car) => car.brand)),
  ];

  const filteredCars = useMemo(() => {
    return cars.filter((car) => {
      const matchesBrand =
        brand === "All" ||
        car.brand === brand;

      const text =
        `${car.brand} ${car.model} ${car.description}`
          .toLowerCase();

      const matchesSearch =
        text.includes(search.toLowerCase());

      return matchesBrand && matchesSearch;
    });
  }, [search, brand]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, brand]);



  const totalPages = Math.ceil(
    filteredCars.length / carsPerPage
  );

  const startIndex =
    (currentPage - 1) * carsPerPage;

  const currentCars = filteredCars.slice(
    startIndex,
    startIndex + carsPerPage
  );

  const goToPage = (page) => {
    if (
      page >= 1 &&
      page <= totalPages
    ) {
      setCurrentPage(page);

      // Optional: scroll back to cars section
      document
        .getElementById("cars")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    }
  };


  const renderPagination = () => {
    if (totalPages <= 1) {
      return null;
    }

    const pages = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);

      if (currentPage <= 4) {
        pages.push(2);
        pages.push(3);
        pages.push(4);
        pages.push("...");
        pages.push(totalPages);
      }

      else if (
        currentPage > 4 &&
        currentPage < totalPages - 3
      ) {
        pages.push("...");
        pages.push(currentPage - 1);
        pages.push(currentPage);
        pages.push(currentPage + 1);
        pages.push("...");
        pages.push(totalPages);
      }

      else {
        pages.push("...");
        pages.push(totalPages - 3);
        pages.push(totalPages - 2);
        pages.push(totalPages - 1);
        pages.push(totalPages);
      }
    }

    return (
      <div
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginTop: "50px",
          marginBottom: "30px",
          padding: "0 15px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            flexWrap: "wrap",
          }}
        >

          <button
            onClick={() =>
              goToPage(currentPage - 1)
            }
            disabled={currentPage === 1}
            style={{
              minWidth: "70px",
              height: "48px",
              padding: "0 16px",
              border: "none",
              borderRadius: "12px",
              background:
                currentPage === 1
                  ? "#f1f1f1"
                  : "#ffffff",
              color:
                currentPage === 1
                  ? "#b5b5b5"
                  : "#111111",
              fontSize: "16px",
              fontWeight: "600",
              cursor:
                currentPage === 1
                  ? "not-allowed"
                  : "pointer",
              boxShadow:
                "0 4px 15px rgba(0,0,0,0.08)",
              transition: "all 0.25s ease",
            }}
            onMouseEnter={(e) => {
              if (currentPage !== 1) {
                e.currentTarget.style.background =
                  "#111111";
                e.currentTarget.style.color =
                  "#ffffff";
                e.currentTarget.style.transform =
                  "translateY(-2px)";
              }
            }}
            onMouseLeave={(e) => {
              if (currentPage !== 1) {
                e.currentTarget.style.background =
                  "#ffffff";
                e.currentTarget.style.color =
                  "#111111";
                e.currentTarget.style.transform =
                  "translateY(0)";
              }
            }}
          >
            Prev
          </button>


          {pages.map((page, index) => {
            if (page === "...") {
              return (
                <span
                  key={`dots-${index}`}
                  style={{
                    width: "48px",
                    height: "48px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "18px",
                    fontWeight: "600",
                    color: "#555",
                  }}
                >
                  ...
                </span>
              );
            }

            const isActive =
              currentPage === page;

            return (
              <button
                key={page}
                onClick={() => goToPage(page)}
                style={{
                  width: "48px",
                  height: "48px",
                  border: "none",
                  borderRadius: "12px",
                  background: isActive
                    ? "#c9a227"
                    : "#ffffff",
                  color: isActive
                    ? "#ffffff"
                    : "#111111",
                  fontSize: "17px",
                  fontWeight: isActive
                    ? "700"
                    : "600",
                  cursor: "pointer",
                  boxShadow:
                    "0 4px 15px rgba(0,0,0,0.08)",
                  transition:
                    "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background =
                      "#c9a227";
                    e.currentTarget.style.color =
                      "#ffffff";
                    e.currentTarget.style.transform =
                      "translateY(-3px)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background =
                      "#ffffff";
                    e.currentTarget.style.color =
                      "#111111";
                    e.currentTarget.style.transform =
                      "translateY(0)";
                  }
                }}
              >
                {page}
              </button>
            );
          })}


          <button
            onClick={() =>
              goToPage(currentPage + 1)
            }
            disabled={
              currentPage === totalPages
            }
            style={{
              minWidth: "70px",
              height: "48px",
              padding: "0 16px",
              border: "none",
              borderRadius: "12px",
              background:
                currentPage === totalPages
                  ? "#f1f1f1"
                  : "#ffffff",
              color:
                currentPage === totalPages
                  ? "#b5b5b5"
                  : "#111111",
              fontSize: "16px",
              fontWeight: "600",
              cursor:
                currentPage === totalPages
                  ? "not-allowed"
                  : "pointer",
              boxShadow:
                "0 4px 15px rgba(0,0,0,0.08)",
              transition: "all 0.25s ease",
            }}
            onMouseEnter={(e) => {
              if (currentPage !== totalPages) {
                e.currentTarget.style.background =
                  "#111111";
                e.currentTarget.style.color =
                  "#ffffff";
                e.currentTarget.style.transform =
                  "translateY(-2px)";
              }
            }}
            onMouseLeave={(e) => {
              if (currentPage !== totalPages) {
                e.currentTarget.style.background =
                  "#ffffff";
                e.currentTarget.style.color =
                  "#111111";
                e.currentTarget.style.transform =
                  "translateY(0)";
              }
            }}
          >
            Next
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="app">

      <Navbar />

      <main>

        <section className="hero">

          <section
            className="hero"
            style={{
              backgroundImage:
                "url('/assets/cars/36.webp')",
              width: "100%",
              height: "500px",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              position: "relative",
            }}
          >

            <div className="hero-overlay"></div>

            <div className="hero-content">

              <motion.p
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.6,
                }}
              >
                PREMIUM CAR RENTAL • DUBAI
              </motion.p>

              <motion.h1
                initial={{
                  opacity: 0,
                  y: 35,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.8,
                  delay: 0.1,
                }}
              >
                Drive The
                <span>
                  {" "}Extraordinary.
                </span>
              </motion.h1>

              <motion.p
                className="hero-description"
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
                transition={{
                  duration: 0.8,
                  delay: 0.3,
                }}
              >
                Experience Dubai behind the
                wheel of the world's most
                exclusive cars.
              </motion.p>

              <motion.a
                href="#cars"
                className="hero-btn"
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.6,
                  delay: 0.5,
                }}
              >
                Explore Fleet
              </motion.a>

            </div>

          </section>

        </section>

        <section
          className="cars-section"
          id="cars"
        >

          <div className="section-heading">

            <div>
              <span>OUR FLEET</span>

              <h2>
                Luxury Rental Cars
              </h2>
            </div>

            <p>
              Find your perfect car from our
              premium Dubai collection.
            </p>

          </div>

          <FilterBar
            search={search}
            setSearch={setSearch}
            brand={brand}
            setBrand={setBrand}
            brands={brands}
          />

          <div className="results">
            Vehicles available
          </div>


          <div className="car-grid">

            {currentCars.map((car, index) => (
              <CarCard
                key={car.id}
                car={car}
                index={index}
              />
            ))}

          </div>


          {filteredCars.length === 0 && (
            <div className="empty">
              <h3>No cars found</h3>

              <p>
                Try another brand or search term.
              </p>
            </div>
          )}


          {renderPagination()}

        </section>

      </main>

      <footer className="footer">

        <div>
          <h2>
            POF<span>RENTAL</span>
          </h2>

          <p>
            Premium luxury car rental in Dubai.
          </p>
        </div>

        <div>
          <p>
            Al Quoz 1, Dubai, UAE
          </p>

          <p>
            +971 54 995 7255
          </p>
        </div>

      </footer>

    </div>
  );
}

export default App;