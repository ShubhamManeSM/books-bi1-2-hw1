import useFetch from "../useFetch";

const Books = () => {
  const {data} = useFetch("http://localhost:3001/books")

  // console.log(data)

  return(
    <div>
      <h2>All Books</h2>
      <ul>
        {data?.map(book => (
          <li key={book._id}>{book.title}</li>
        ))}
      </ul>
    </div>
  )
}

export default Books;

