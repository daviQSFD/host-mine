# Minecraft Hosting Project

This project provides a simple server for hosting Minecraft games. It is built using TypeScript and Node.js, allowing for easy customization and management of Minecraft server instances.

## Project Structure

```
minecraft-host
├── src
│   ├── server.ts          # Entry point for the application
│   ├── config             # Configuration settings
│   │   └── index.ts       # Exports configuration settings
│   ├── controllers        # Server management logic
│   │   └── serverController.ts # Manages server lifecycle
│   └── types              # Type definitions
│       └── index.ts       # Exports interfaces for configuration and responses
├── package.json           # npm configuration file
├── tsconfig.json          # TypeScript configuration file
└── README.md              # Project documentation
```

## Setup Instructions

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd minecraft-host
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Compile TypeScript:**
   ```
   npm run build
   ```

4. **Run the server:**
   ```
   npm start
   ```

## Usage Guidelines

- Modify the configuration in `src/config/index.ts` to set your desired port and other settings.
- Use the `ServerController` class in `src/controllers/serverController.ts` to manage the server lifecycle.
- Ensure you have the necessary permissions and resources to run a Minecraft server.

## Contributing

Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.