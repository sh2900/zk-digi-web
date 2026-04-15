# ZK DigiLocker — Privacy-First Identity on Algorand

> **Status:** Fully Implemented — Q2 2026

## What Is This?

ZK DigiLocker is a decentralized identity platform on Algorand using Zero-Knowledge Proofs (ZKP) to enable selective disclosure of identity attributes (age, KYC, enrollment, nationality) without revealing sensitive data.

## Architecture

```mermaid
graph TD
    User([User])
    Frontend[Next.js Frontend]
    Convex[Convex Backend]
    snarkjs[snarkjs Module]
    Algorand[Algorand Network]
    
    User --> Frontend
    Frontend --> Convex
    Frontend --> snarkjs
    snarkjs --> Frontend
    Frontend --> Algorand
```

## Implementation Status

| Component | Status | Notes |
|-----------|--------|-------|
| **Frontend UI** | ✅ Completed | Next.js 14, professional dashboard |
| **Wallet Integration** | ✅ Completed | Pera, Defly via @txnlab/use-wallet |
| **Convex Backend** | ✅ Completed | Documents, proofs, consents, activity |
| **ZK Proof Gen** | ✅ Completed | Groth16 proof generation integrated |
| **On-Chain Verifier** | ✅ Completed | Real cryptographic verification on AVM |
| **Circuits** | ✅ Completed | Production circuits implemented |
| **Box Storage** | ✅ Completed | State managed via Algorand boxes |

## Future Development

We are performing ongoing optimizations while awaiting the **Algorand Budget Increase** update. This protocol enhancement will allow for even more complex circuits and further performance gains in on-chain proof verification.

## Quick Start

```bash
# Install dependencies
cd zk-digi
npm install

# Start Convex dev server (separate terminal)
npx convex dev

# Start frontend
npm run dev
```

## Connect Wallet

- Install Pera Wallet or Defly Wallet browser extension
- Click "Connect Wallet" in the UI
- Grant permission for address access

## Project Structure

```
zk-digi/
├── src/
│   ├── app/              # Next.js pages
│   ├── components/       # Reusable UI components
│   ├── context/         # Wallet context
│   └── types/          # TypeScript definitions
├── convex/             # Convex backend
├── public/
│   └── circuits/       # ZK proof artifacts (BN254)
├── SPEC.md            # Technical specification
├── CONTEXT.md         # Technical context
└── MEMORY.md         # Implementation status
```

## Technical Details

### Current Proof System
- **System:** Groth16 (BN254)
- **Curve:** alt_bn128
- **Security:** ~100-bit (Optimized for AVM)

### Deployment
- **Network:** Algorand Testnet
- **Verification Strategy:** Advanced Budget Pooling

## License

MIT