export const resolvers = {
  Book: {
    author: (parent, args, context, info) => {
      console.log(parent);
      return data.authors.find((author) => author.id === parent.authorId);
    },
  },

  Author: {
    books: (parent, args, context, info) => {
      return data.books.filter((book) => parent.bookIds.includes(book.id));
    },
  },
  Query: {
    authors: (parent, args, context, info) => {
      return data.authors;
    },
    books: (parent, args, context, info) => {
      return data.books;
    },
  },
  Mutation: {
    addBook: (parent, args, context, info) => {
      const newBook = {
        id: String(data.books.length + 101),
        title: args.title,
        publishedYear: args.publishedYear,
        authorId: args.authorId,
      };
      data.books.push(newBook);
      // also update author's bookIds
      const author = data.authors.find((author) => author.id === args.authorId);
      if (author) {
        author.bookIds.push(newBook.id);
      }
      return newBook;
    },
  },
};

const data = {
  authors: [
    { id: "1", name: "J.K. Rowling", bookIds: ["101", "102"] },
    { id: "2", name: "J.R.R. Tolkien", bookIds: ["103"] },
  ],
  books: [
    {
      id: "101",
      title: "Harry Potter and the Sorcerer's Stone",
      publishedYear: 1997,
      authorId: "1",
    },
    { id: "102", title: "The Hobbit", publishedYear: 1937, authorId: "1" },
    {
      id: "103",
      title: "A Game of Thrones",
      publishedYear: 1996,
      authorId: "2",
    },
  ],
};
