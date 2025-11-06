## Foundry

**Foundry is a blazing fast, portable and modular toolkit for Ethereum application development written in Rust.**

Foundry consists of:

-   **Forge**: Ethereum testing framework (like Truffle, Hardhat and DappTools).
-   **Cast**: Swiss army knife for interacting with EVM smart contracts, sending transactions and getting chain data.
-   **Anvil**: Local Ethereum node, akin to Ganache, Hardhat Network.
-   **Chisel**: Fast, utilitarian, and verbose solidity REPL.

## Overview

This repository implements a token distribution system on the Ethereum blockchain. It allows for the distribution of ERC20 tokens (like USDC) to multiple addresses in a single transaction. The core functionality is encapsulated in the `TokenDistributor` contract, which can be interacted with via the provided TypeScript script.

## Documentation

https://book.getfoundry.sh/

### Usage

#### Running the Scripts

To run the TypeScript script that distributes tokens, make sure to set up your environment variables in the `.env` file located in `src/config/`. You can then compile and run the script as follows:

1. **Compile the TypeScript code**:
   ```bash
   npm run build
   ```

2. **Run the distribution script**:
   ```bash
   npm start
   ```

#### Running Tests

Tests are implemented using Foundry. You can execute the tests for the `TokenDistributor` contract with the following command:

```bash
forge test --verbosity 2
```


### Build

```shell
$ forge build
```

### Test

```shell
$ forge test
```

### Format

```shell
$ forge fmt
```

### Gas Snapshots 

```shell
$ forge snapshot
```

### Anvil

This will run a test instance for anvil that

```shell
anvil \
  --mnemonic "test test test test test test test test test test test junk" \
  --derivation-path "m/44'/60'/0'/0/" \
  --accounts 10 \
  --balance 10000 \
  --chain-id 31337 \
  --timestamp 1700000000 \
  --gas-limit 30000000 \
  --base-fee 0 \
  --host 127.0.0.1 \
  --port 8545
```

### Deploy

```shell
$ forge script script/Counter.s.sol:CounterScript --rpc-url <your_rpc_url> --private-key <your_private_key>
```

### Cast

```shell
$ cast <subcommand>
```

### Help

```shell
$ forge --help
$ anvil --help
$ cast --help
```
