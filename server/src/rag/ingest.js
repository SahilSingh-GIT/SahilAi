import fs from 'fs/promises';
import path from 'path';
import { RecursiveCharacterTextSplitter } from "langchain/text_splitter";
import { Document } from "@langchain/core/documents";
import { fileURLToPath } from 'url';
import { LocalJSONVectorStore, embeddings, saveVectorStore } from './store.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const KNOWLEDGE_DIR = path.join(__dirname, '..', '..', '..', 'knowledge');

async function readDirectoryRecursive(dir) {
  let results = [];
  const list = await fs.readdir(dir, { withFileTypes: true });
  for (const file of list) {
    const filePath = path.resolve(dir, file.name);
    if (file.isDirectory()) {
      results = results.concat(await readDirectoryRecursive(filePath));
    } else if (file.name.endsWith('.md')) {
      results.push(filePath);
    }
  }
  return results;
}

async function ingest() {
  console.log('Starting knowledge ingestion...');
  
  try {
    const files = await readDirectoryRecursive(KNOWLEDGE_DIR);
    const documents = [];

    for (const file of files) {
      const content = await fs.readFile(file, 'utf-8');
      
      // Determine category and project
      const relativePath = path.relative(KNOWLEDGE_DIR, file);
      const isProject = relativePath.startsWith('projects');
      const category = isProject ? 'project' : path.basename(file, '.md');
      const projectName = isProject ? path.basename(file, '.md') : null;
      
      documents.push(
        new Document({
          pageContent: content,
          metadata: {
            source: relativePath,
            category,
            projectName,
          },
        })
      );
    }

    const textSplitter = new RecursiveCharacterTextSplitter({
      chunkSize: 500,
      chunkOverlap: 100,
    });

    const splitDocs = await textSplitter.splitDocuments(documents);
    console.log(`Files: ${files.length}`);
    console.log(`Chunks: ${splitDocs.length}`);
    
    console.log('Generating embeddings and building index...');
    
    // Create new store and save it
    const store = await LocalJSONVectorStore.fromDocuments(splitDocs, embeddings);
    await saveVectorStore(store);

    console.log('Knowledge ingestion complete');
    console.log('Vector index saved');
    
  } catch (error) {
    console.error('Error during ingestion:', error);
    process.exit(1);
  }
}

ingest();
