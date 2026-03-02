import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

const pizzaData = [
  {
    name: 'Focaccia',
    ingredients: 'Bread with italian olive oil and rosemary',
    price: 6,
    photoName: 'pizzas/focaccia.jpg',
    soldOut: false,
  },
  {
    name: 'Pizza Margherita',
    ingredients: 'Tomato and mozarella',
    price: 10,
    photoName: 'pizzas/margherita.jpg',
    soldOut: false,
  },
  {
    name: 'Pizza Spinaci',
    ingredients: 'Tomato, mozarella, spinach, and ricotta cheese',
    price: 12,
    photoName: 'pizzas/spinaci.jpg',
    soldOut: false,
  },
  {
    name: 'Pizza Funghi',
    ingredients: 'Tomato, mozarella, mushrooms, and onion',
    price: 12,
    photoName: 'pizzas/funghi.jpg',
    soldOut: false,
  },
  {
    name: 'Pizza Salamino',
    ingredients: 'Tomato, mozarella, and pepperoni',
    price: 15,
    photoName: 'pizzas/salamino.jpg',
    soldOut: true,
  },
  {
    name: 'Pizza Prosciutto',
    ingredients: 'Tomato, mozarella, ham, aragula, and burrata cheese',
    price: 18,
    photoName: 'pizzas/prosciutto.jpg',
    soldOut: false,
  },
];

// parent
function App() {
  return (
    <div className="container">
      <Header />
      <Menu />
      <Footer />
    </div>
  );
}

// child
function Header() {
  // const style = { color: 'blue', fontSize: '40px', textTransform: 'uppercase' };
  const style = {};

  return (
    <header className="header">
      <h1 style={style}>Fast React Pizza Co.</h1>;
    </header>
  );
}

// child/ parent of Pizza component
function Menu() {
  const pizzas = pizzaData;
  // const pizzas = [];
  const numPizzas = pizzas.length;

  return (
    <main className="menu">
      <h2>Our Menu</h2>
      {numPizzas ? (
        <>
          <p>
            Authentic thic italian cusine. 6 creative dishes to choose from. All
            from our stone oven, all organic all delicious
          </p>
          <ul className="pizzas">
            {pizzas.map((pizzaObj) => (
              <Pizza pizzaData={pizzaObj} key={pizzaObj.name} />
            ))}
          </ul>
        </>
      ) : (
        <p>We're still working on our menu</p>
      )}
      {/* <ul className="pizzas">
        {pizzaData.map((pizzaObj) => (
          <Pizza
            name={pizzaObj.name}
            ingredients={pizzaObj.ingredients}
            price={pizzaObj.price}
            photoName={pizzaObj.photoName}
            soldOut={pizzaObj.soldOut}
          />
        ))}
      </ul> */}
    </main>
  );
}

// grandchild of Menu component
function Pizza({ pizzaData }) {
  // if (pizzaData.soldOut) return null;
  return (
    <li className={`pizza ${pizzaData.soldOut ? 'sold-out' : ''}`}>
      <img src={pizzaData.photoName} alt={pizzaData.name}></img>
      <div className="">
        <h3>{pizzaData.name}</h3>
        <p>{pizzaData.ingredients}</p>

        {/* {pizzaData.soldOut ? (
          <span>SOLD OUT</span>
        ) : (
          <span>pizzaData.price</span>
        )} */}

        <span>{pizzaData.soldOut ? 'SOLD OUT' : pizzaData.price}</span>
      </div>
    </li>
  );
}

function Footer() {
  const time = new Date().getHours();
  const openHour = 8;
  const closeHour = 22;

  const isOpen = time >= openHour && time <= closeHour;
  console.log(isOpen);

  // if (!isOpen) return <p>Closed</p>;

  return (
    <footer className="footer">
      {isOpen ? (
        <Order closeHour={closeHour} openHour={openHour} />
      ) : (
        <p>
          Were happy to welcome you between {openHour}:00 up to {closeHour}
        </p>
      )}
    </footer>
  );
}

function Order({ closeHour, openHour }) {
  return (
    <div className="order">
      <p>
        Were Open from {openHour}:00 until {closeHour}:00 Come and visit Us for
        order online
      </p>
      <button className="btn">Order Now</button>
    </div>
  );
}

// React v18
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
