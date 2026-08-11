import React from "react";
import { motion } from "framer-motion";

import {
  Heart,
  Fuel,
  Users,
  CalendarDays,
  Gauge,
  MapPin,
  Palette,
  CarFront,
} from "lucide-react";

export default function CarCard({ car, index = 0 }) {

  const mapUrl =
    "https://www.google.com/maps/search/?api=1&query=POF+Rental,+419+Sheikh+Zayed+Road,+Al+Quoz+1,+Dubai,+UAE";

  return (
    <motion.article
      className="car-card"

      initial={{
        opacity: 0,
        y: 60,
      }}

      whileInView={{
        opacity: 1,
        y: 0,
      }}

      viewport={{
        once: true,
        amount: 0.15,
      }}

      transition={{
        duration: 0.65,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}

      whileHover={{
        y: -8,
        transition: {
          duration: 0.3,
        },
      }}
    >

      <div className="car-image">

        {car.offerPrice && (
          <motion.div
            className="offer"

            initial={{
              opacity: 0,
              x: -20,
            }}

            whileInView={{
              opacity: 1,
              x: 0,
            }}

            viewport={{
              once: true,
            }}

            transition={{
              delay: index * 0.08 + 0.2,
              duration: 0.5,
            }}
          >
            SPECIAL OFFER
          </motion.div>
        )}

        {/* HEART */}
        <motion.button
          className="heart"
          type="button"
          whileHover={{
            scale: 1.12,
          }}
          whileTap={{
            scale: 0.9,
          }}
          aria-label="Add to favorites"
        >
          <Heart size={19} />
        </motion.button>

        <motion.img
          src={car.image}
          alt={`${car.brand} ${car.model}`}

          whileHover={{
            scale: 1.07,
          }}

          transition={{
            duration: 0.5,
            ease: "easeOut",
          }}
        />

      </div>

      <div className="car-content">

        <div className="car-price-top">

          <motion.div
            className="price-display"

            initial={{
              opacity: 0,
              x: 20,
            }}

            whileInView={{
              opacity: 1,
              x: 0,
            }}

            viewport={{
              once: true,
            }}

            transition={{
              delay: index * 0.08 + 0.15,
              duration: 0.5,
            }}
          >

            {car.offerPrice ? (
              <>
                <span className="old-price">
                  {Number(car.price).toLocaleString()}
                </span>

                <strong>
                  {Number(car.offerPrice).toLocaleString()}
                </strong>
              </>
            ) : (
              <strong>
                {Number(car.price).toLocaleString()}
              </strong>
            )}

            <span className="price-aed">
              AED
            </span>

            <span className="price-day">
              Avg/Day
            </span>

          </motion.div>

          <motion.div
            className="car-category"

            initial={{
              opacity: 0,
              x: 30,
            }}

            animate={{
              opacity: 1,
              x: 0,
            }}

            transition={{
              delay: index * 0.08 + 0.25,
              duration: 0.5,
            }}
          >
            <CarFront size={18} />

            <span>
              {car.category || "POF Sport"}
            </span>
          </motion.div>

        </div>

        <motion.div
          className="car-top"

          initial={{
            opacity: 0,
            y: 15,
          }}

          whileInView={{
            opacity: 1,
            y: 0,
          }}

          viewport={{
            once: true,
          }}

          transition={{
            delay: index * 0.08 + 0.2,
            duration: 0.5,
          }}
        >
          <div>
            <h2>
              {car.brand}
              <span> | </span>
              {car.model}
            </h2>
          </div>
        </motion.div>

        <p className="description">
          {car.description}
        </p>

        <motion.p
          className="discount-line"

          initial={{
            opacity: 0,
            x: -25,
          }}

          whileInView={{
            opacity: 1,
            x: 0,
          }}

          viewport={{
            once: true,
          }}

          transition={{
            duration: 0.7,
            delay: index * 0.08 + 0.3,
          }}
        >
          Extra Discounts Available This Summer
        </motion.p>

        <motion.div
          className="specs"

          initial={{
            opacity: 0,
          }}

          whileInView={{
            opacity: 1,
          }}

          viewport={{
            once: true,
          }}

          transition={{
            duration: 0.6,
            delay: index * 0.08 + 0.35,
          }}
        >

          <span>
            <CalendarDays size={21} />
            {car.year}
          </span>

          <span>
            <Gauge size={21} />
            {car.engine}
          </span>

          <span>
            <Fuel size={21} />
            {car.fuel}
          </span>

          <span>
            <Users size={21} />
            {car.seats} Seats
          </span>

          <span>
            <Palette size={21} />
            {car.color}
          </span>

        </motion.div>

        <div className="card-divider" />

        <div className="price-row">

          <a
            className="location-link"
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPin size={22} />

            <span>
              <strong>
                POF Rental
              </strong>

              <small>
                Al Quoz 1, Dubai UAE
              </small>
            </span>
          </a>

          <div className="pof-logo">
            <strong>
              POF
            </strong>

            <span>
              RENTAL
            </span>
          </div>

          <motion.button
            className="book-btn"
            type="button"

            whileHover={{
              scale: 1.05,
            }}

            whileTap={{
              scale: 0.95,
            }}
          >
            Book Now
          </motion.button>

        </div>

      </div>

    </motion.article>
  );
}