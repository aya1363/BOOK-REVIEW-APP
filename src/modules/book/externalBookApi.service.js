import axios from "axios";
const BASE_URL = "http://localhost:3000";

export const getBookReviews = async (isbn, token) => {
  const res = await axios.get(`${BASE_URL}/books/review/${isbn}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

function getBooks(callback) {
  axios.get("http://localhost:3000/books")
    .then(res => callback(null, res.data))
    .catch(err => callback(err, null));
}

getBooks((err, data) => {
  if (err) console.error(err);
  else console.log(data);
});

axios.get("http://localhost:3000/books/isbn/12345")
  .then(res => console.log(res.data))
  .catch(err => console.error(err));

async function getBooksByAuthor(author) {
  try {
    const res = await axios.get(`http://localhost:3000/books/author/${author}`);
    console.log(res.data);
  } catch (err) {
    console.error(err);
  }
}
getBooksByAuthor("J.K. Rowling");

async function getBooksByTitle(title) {
  try {
    const res = await axios.get(`http://localhost:3000/books/title/${title}`);
    console.log(res.data);
  } catch (err) {
    console.error(err);
  }
}
getBooksByTitle("Harry Potter");