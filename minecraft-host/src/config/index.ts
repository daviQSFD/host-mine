export const config = {
    port: process.env.PORT || 25565,
    environment: process.env.NODE_ENV || 'development',
    maxPlayers: process.env.MAX_PLAYERS || 20,
    serverName: process.env.SERVER_NAME || 'Minecraft Server',
};