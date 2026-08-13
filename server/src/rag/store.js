import fs from 'fs/promises';
import path from 'path';
import { MemoryVectorStore } from "langchain/vectorstores/memory";
import { HuggingFaceTransformersEmbeddings } from "@langchain/community/embeddings/hf_transformers";
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const INDEX_PATH = path.join(__dirname, '..', '..', 'vector_index.json');

export const embeddings = new HuggingFaceTransformersEmbeddings({
  model: "Xenova/all-MiniLM-L6-v2",
});

export class LocalJSONVectorStore extends MemoryVectorStore {
  constructor(embeddings) {
    super(embeddings);
  }

  async save(filePath) {
    const data = JSON.stringify(this.memoryVectors);
    await fs.writeFile(filePath, data, 'utf-8');
  }

  static async load(filePath, embeddings) {
    try {
      const data = await fs.readFile(filePath, 'utf-8');
      const memoryVectors = JSON.parse(data);
      const store = new LocalJSONVectorStore(embeddings);
      store.memoryVectors = memoryVectors;
      return store;
    } catch (error) {
      return null;
    }
  }
}

let storeInstance = null;

export const getVectorStore = async () => {
  if (storeInstance) return storeInstance;
  
  storeInstance = await LocalJSONVectorStore.load(INDEX_PATH, embeddings);
  return storeInstance;
};

export const saveVectorStore = async (store) => {
  await store.save(INDEX_PATH);
  storeInstance = store;
};

export { INDEX_PATH };
