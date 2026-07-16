<h1 align="center">
  <img width="320" src="assets/img/logo.svg" alt="OpenWeather CLI">
</h1>

# OpenWeather CLI

A command-line application for retrieving the current weather from the [OpenWeather API](https://openweathermap.org/).

Create an OpenWeather account and obtain an API key before using the application.

## Installation

```bash
# Install globally
npm install --global @disaythis/openweather-cli

# Or install dependencies to run the repository locally
npm install
```

## Usage

```bash
weather
```

With a local repository checkout, the equivalent command is:

```bash
npm start
```

The CLI stores its settings in a configuration file in the user's home directory. Environment variables take precedence over stored values.

```bash
TOKEN=<openweather-api-key> CITY=<city> weather
```

## Options

- `-h` - Show help.
- `-t <token>` - Save an OpenWeather API token.
- `-s <city>` - Save the default city.

Examples:

```bash
weather -t <openweather-api-key>
weather -s Moscow
weather
```

## Development

```bash
npm install
npm test
npm pack --dry-run
```

## Publishing

Publishing is performed by the GitHub Actions workflow after a GitHub Release is published. Configure npm Trusted Publishing for this repository before creating a release, and increment the version in `package.json` for every new npm release.
