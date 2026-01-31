# Solana SPL Token Project

Objective: Mint, Send and Trade SPL Tokens on devnet.

## Project Overview

This project demonstrates the process of creating a custom SPL token on the Solana Devnet, adding metadata using Metaplex, and performing token transfers.

### Token Details

- **Name:** Solana Class Token
- **Symbol:** SCT
- **Mint Address:** `AGgPwjUZN7CLjLXdY1TrPU1rtZhC3v79Lw3u9je43M3j`
- **Metadata URI:** [Metadata Link](https://gist.githubusercontent.com/ItsSVK/72c9227f88c76d8be260189c89aa003d/raw/ae5afdff8be30e3910a8d7d59b4b94cc955d94d9)

### Transactions

- **Metadata Creation Hash:** `8HJXjyPsUbZGZEtfc4JcJAzG7y5z1PovzQnYsQFXDKKHSZaDLWz1CwAoD83RGLRvWQeux72dBYF5fgACRZsd1Mz`
- **Token Transfer (Mint to Friend) Hash:** `2DW4c2eNFCDcUvNTk7JHK1Fsb16S8Bq4VB7aAiXHyCQTfaeHskr5YCZzYu8txpBfh7Y3hk6NJPmCqipYgWSjvBL8`

Explorer Link: [View Metadata Transaction](https://explorer.solana.com/tx/8HJXjyPsUbZGZEtfc4JcJAzG7y5z1PovzQnYsQFXDKKHSZaDLWz1CwAoD83RGLRvWQeux72dBYF5fgACRZsd1Mz?cluster=devnet)

## Screenshots

### Token in Wallet
![Token Screenshot](assets/token.png)

### Successful Transaction
![Transaction Screenshot](assets/transaction.png)

## Getting Started

### Prerequisites
- [Bun](https://bun.sh/) installed.

### Installation
```bash
bun install
```

### Running the Scripts
To mint and add metadata:
```bash
bun run spl_metadata.ts
```
To transfer tokens:
```bash
bun run spl.ts
```
