# Resound Control

Resound Control is an audio mixer control surface developed with simplicity and functionality in mind. This application is made for volunteer audio engineers needing real-time remote control over their digital mixer. It features a modular UI, allowing for preset layouts and customization.

This implementation is designed to communicate via websocket over WiFi with its partner repo, [RPi Mixer Simulator](https://github.com/JustBland/rpi-mixer-simulator). This application is functional on it's own, however, using the included "demo" option after booting. The demo version includes all features, except for demonstrateable communication due to the lack of server-side functionality during use.

## Technologies

- HTML, CSS, and TypeScript
- Java
- React
- Websockets

## Prerequisites

- Node.js and npm
- RPi Mixer Simulator

## Installation

TBD

## Features

- Fader bank
- Channel selection
- Basic effects (gate, EQ, compression)
- Websocket communication
