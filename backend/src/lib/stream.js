import { StreamChat } from "stream-chat"
import "dotenv/config"

const apikey = process.env.STEAM_API_KEY;
const apiSecret = process.env.STEAM_SECRET_KEY;

if (!apikey || !apiSecret) {
  console.log("Stream API key or Secret is missing");
}

const streamClient = StreamChat.getInstance(apikey, apiSecret);

export const upsertStreamUser = async (userData) => {
  try {
    await streamClient.upsertUsers([userData]);
    return userData
  } catch (error) {
    console.log("Error upserting Stream user", error);

  }
}

export const generateStreamToken = (userId) => {
  try {
    //ensure user id is a String
    const userIdStr = userId.toString();
    return streamClient.createToken(userIdStr);
  } catch (error) {
    console.log("Error generating Stream Token", error);

  }
}