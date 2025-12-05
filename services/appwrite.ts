// appwrite.ts
import { Client, Databases, ID, Query } from "react-native-appwrite";


//track the searches made by user

const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID;
const COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID;

const client = new Client()
     .setEndpoint('https://cloud.appwrite.io/v1')
     .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!);

     const database = new Databases(client);
     
export const updateSearchCount = async (query: string, movie: Movie) =>  {
  try {
 const result = await database.listDocuments(
    DATABASE_ID!,
    COLLECTION_ID!, [
      Query.equal('searchTerm', query)
       ]
 )

  // Check if a record of that search has already been stored
  if (result.documents.length > 0) {
    const existingMovies = result.documents[0];
    await database.updateDocument(
      DATABASE_ID!,
      COLLECTION_ID!,
      existingMovies.$id,
      {
        count: existingMovies.count + 1,
      },
      [] // permissions array (required in newer versions)
    );
  } else {
    await database.createDocument(
      DATABASE_ID!,
      COLLECTION_ID!,
      ID.unique(),
      {
        searchTerm: query,
        count: 1,
        movie_id: movie.id,
        title: movie.title,
        poster_url: movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : '',
      },
      [] // permissions array (required in newer versions)
    );
  }

} catch (error) {
    console.error("Error updating search count:", error);
    throw error;
}
  

}

export const   getTrendingMovies = async () => {
    try {
        const result = await database.listDocuments(
            DATABASE_ID!,
            COLLECTION_ID!,
            [
                Query.limit(5),
                Query.orderDesc('count')
            ]
        );
        return result.documents as unknown as TrendingMovie[];
    } catch (error) {
        console.error("Error getting trending movies:", error);
        throw error;
    }
}

  //If a document is found increment the searchCount field
  // if no document is found create a new one
  // create a new document in Appwrite -> 1
  