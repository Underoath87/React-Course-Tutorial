import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// function Test() {
//   const [movieRating, setMovieRating] = useState(0);
//   return (
//     <div>
//       <StarRating color="violet" maxRating={10} onsetRating={setMovieRating} />
//       <p>this movie was rated {movieRating} stars</p>
//     </div>
//   );
// }

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <>
      <App />

      {/* <StarRating
        maxRating={5}
        messages={['Terrible', 'bad', 'good', 'great', 'Excellent']}
      />
      <StarRating size={24} color="red" defaultRating={3} />
      <StarRating size={35} color="blue" />
      <Test /> */}
    </>
  </React.StrictMode>,
);
