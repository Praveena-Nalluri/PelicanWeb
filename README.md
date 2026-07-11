# PelicanWeb

PelicanWeb is a web application for the Pelican tool, a unit testing framework designed specifically for Azure Logic Apps. This application allows users to list and interact with all Logic Apps in a given Azure subscription, configured through provided settings.

## Introduction

PelicanWeb offers a visual interface for managing and testing Logic Apps within your Azure subscription, leveraging the Pelican unit testing framework. It streamlines the discovery and testing of Logic Apps based on your subscription and configuration, facilitating quality assurance and rapid development.

## Getting Started

Follow these steps to get PelicanWeb running:

### Installation
1. Clone the repository:
    ```bash
    git clone https://github.com/neudesic/PelicanWeb.git
    cd PelicanWeb
    ```
2. Install dependencies:
    ```bash
    npm install
    ```
3. Configure your Azure subscription and Logic App settings in the application's configs (update the config file as directed in project documentation).

### Software Dependencies
- Node.js (v16.x or above recommended)
- npm (comes bundled with Node.js)
- Azure credentials and subscription access

### Latest Releases
Refer to the [Releases](https://github.com/neudesic/PelicanWeb/releases) page for updates and versions.

### API Reference
Document the application's REST API endpoints, configuration options, and integration interfaces as the project evolves.

## Build and Test

Run the following commands to build and test PelicanWeb:
```bash
npm run build
npm test
```
You can use the Pelican framework's features for unit testing your Logic Apps. Extend this section with more details on test cases, configuration, and outputs as needed.

## Contributing

We welcome contributions! To get started:
1. Fork the repository.
2. Create a feature branch.
3. Commit your changes and push to your fork.
4. Open a Pull Request describing your changes.

Read [CONTRIBUTING.md](CONTRIBUTING.md) if available for more details on guidelines and best practices.

## References

- [ASP.NET Core](https://github.com/aspnet/Home)
- [Visual Studio Code](https://github.com/Microsoft/vscode)
- [Chakra Core](https://github.com/Microsoft/ChakraCore)

For best practices in README files, see [Microsoft Guidelines](https://docs.microsoft.com/en-us/azure/devops/repos/git/create-a-readme?view=azure-devops).
