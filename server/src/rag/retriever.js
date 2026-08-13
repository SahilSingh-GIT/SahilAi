import { getVectorStore } from './store.js';

export const retrieveContext = async (query, k = 5) => {
  const store = await getVectorStore();
  if (!store) {
    console.warn("Vector store not available for retrieval");
    return [];
  }
  
  const results = await store.similaritySearch(query, k);
  return results;
};
