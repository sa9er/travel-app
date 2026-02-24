import { OAuthProvider, Query, ID } from "appwrite";
import { account, appwriteConfig, database } from "./client";
import { redirect } from "react-router";

export const loginWithGoogle = async () => {
    try
    {
        account.createOAuth2Session(
            { provider: OAuthProvider.Google }
        )
    } catch (error)
    {
        console.error('message: loginWithGoogle', error);
    }
}

export const getUser = async () => {
    try
    {
        const user = await account.get();

        if (!user) return redirect('/sign-in');

        const { rows: documents } = await database.listRows({
            databaseId: appwriteConfig.databaseId,
            tableId: appwriteConfig.userTableId,
            queries: [
                Query.equal('accountId', user.$id),
                Query.select(['name', 'email', 'imageUrl', 'joinedAt', 'accountId'])
            ]

        })
    } catch (error)
    {
        console.error(error);
    }
}
export const getGooglePicture = async () => {
    try
    {
        //get the current user session
        const session = await account.getSession('current');

        // get OAuth2 token from sesion
        const oAuthToken = session.providerAccessToken;

        if (!oAuthToken)
        {
            console.log('No OAuth token found');
            return null;
        }

        // make a request to Google People API to get the user's profile picture
        const response = await fetch('https://people.googleapis.com/v1/people/me?personFields=photos', {
            headers: {
                Authorization: `Bearer ${oAuthToken}`
            }
        });

        if (!response.ok)
        {
            console.log('Failed to fetch profile picture from Google', response.statusText);
            return null;
        }

        const data = await response.json();

        // extract the profile picture URL from the response
        const photoUrl = data.photos && data.photos.length > 0 ?
            data.photos[0].url
            : null;

        return photoUrl;

    } catch (error)
    {
        console.log('getGooglePicture error:', error);
    }
}
export const storeUserData = async () => {
    try
    {
        const user = await account.get();

        if (!user) return null;

        // check if user data already exists in the database
        const { rows: documents } = await database.listRows({
            databaseId: appwriteConfig.databaseId,
            tableId: appwriteConfig.userTableId,
            queries: [
                Query.equal('accountId', user.$id)
            ]
        });

        if (documents.length > 0) return documents[0];

        // get profile picture from Google
        const imageUrl = await getGooglePicture();

        // create a new user document 
        const newUser = await database.createRow({
            databaseId: appwriteConfig.databaseId,
            tableId: appwriteConfig.userTableId,
            rowId: ID.unique(),                  // Generates a unique ID
            data:
            {
                accountId: user.$id,
                name: user.name,
                email: user.email,
                imageUrl: imageUrl || '',
                joinedAt: new Date().toISOString()
            }
        });

        return newUser;

    } catch (error)
    {
        console.error(error);
    }
}
export const getExistingUser = async () => {
    try
    {
        const user = await account.get();

        if (!user) return null;

        // check if user data already exists in the database
        const { rows: documents } = await database.listRows({
            databaseId: appwriteConfig.databaseId,
            tableId: appwriteConfig.userTableId,
            queries: [
                Query.equal('accountId', user.$id)
            ]
        });

        if (documents.length > 0) return documents[0];

        if (documents.length === 0) return null;

    } catch (error)
    {
        console.log('getExistingUser error:', error);
    }
}
export const logoutUser = async () => {
    try
    {

    } catch (error)
    {
        console.error(error);
    }
}