export interface Config {
    port: number;
    host: string;
    maxPlayers: number;
}

export interface ServerStatus {
    online: boolean;
    players: number;
    maxPlayers: number;
    message: string;
}