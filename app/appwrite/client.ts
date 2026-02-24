
import { Client, Account, Databases, Storage, TablesDB } from 'appwrite';

export const appwriteConfig = {
    endpoint: import.meta.env.VITE_APPWRITE_APIS_ENDPOINT || 'http://localhost/v1',
    databaseId: import.meta.env.VITE_APPWRITE_DATABASE_ID || 'travel-web-database',
    userTableId: import.meta.env.VITE_APPWRITE_USER_TABLE_ID || 'users',
    tripsTableId: import.meta.env.VITE_APPWRITE_TRIPS_TABLE_ID || 'trips',
    projectId: import.meta.env.VITE_APPWRITE_PROJECT_ID || 'travel-web-app',
    apiKey: import.meta.env.VITE_APPWRITE_SECRET || '',
}

const client = new Client()
    .setEndpoint(appwriteConfig.endpoint)
    .setProject(appwriteConfig.projectId)
    
const account = new Account(client);
const database = new TablesDB(client);
const storage = new Storage(client);

export { client, account, database, storage };