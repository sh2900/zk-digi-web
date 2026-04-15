# ZK-Digi — Technical Context

> **Last Updated:** April 2026

## 1. Zero-Knowledge Framework

The project utilizes the `snarkjs` library and Groth16 algorithm for privacy-preserving verification:
- **Proof Encoding:** Cryptographic points (G1/G2) are formatted into big-endian byte arrays for AVM compatibility.
- **On-Chain Verification:** Puya TS smart contracts verify proofs using optimized pairing checks.
- **Client-Side Proving:** Local computation ensures sensitive PII (Personally Identifiable Information) never leaves the user's browser.

## 2. Cryptographic Strategy

| Feature | Current Selection | Rationale |
| :--- | :--- | :--- |
| **System** | Groth16 | Smallest proof size and fastest on-chain verification. |
| **Curve** | BN254 | Optimized for the current AVM state and `snarkjs` performance. |
| **Security** | ~100-bit | Sufficient for proof-of-concept and current hardware limits. |
| **Optimization** | Budget Pooling | Groups application calls to boost computational gas. |

## 3. Proof Generation (Client)

```typescript
const { proof, publicSignals } = await snarkjs.groth16.fullProve(
  { dob: "20000101", minAge: 18 },
  "circuit.wasm",
  "circuit_final.zkey"
);
```

## 4. On-Chain Verification

The `ZkVerifier` contract performs the following:
1. Validates the encoding of G1 and G2 proof points.
2. Combines public signals with the verification key (VKey).
3. Executes a series of optimized elliptic curve operations across clustered application calls (Budget Pooling).
4. Emits a verification success signal or reverts on invalid proofs.

## 5. Circuit Portfolio ✅

| Circuit | Status | Implementation |
|---------|--------|----------|
| **age_check** | ✅ Completed | Proves age > 18 without revealing DOB. |
| **kyc_verified** | ✅ Completed | Proves valid signature from a trusted KYC issuer. |
| **document_verifier**| ✅ Completed| Proves document authenticity via SHA-256 anchors. |

## 6. Contract Architecture

```
┌─────────────────────────────────────┐
│  Digi-Locker Manager (Frontend logic) │
├─────────────────────────────────────┤
│  Verifier App (ZkVerifier)            │
├─────────────────────────────────────┤
│  Vault Storage (Algorand Boxes)       │
└─────────────────────────────────────┘
```

## 7. Protocol Dependencies

The system is fully operational. We are tracking the **Algorand Protocol Update** for **Computational Budget Increase**, which will allow us to:
- Reduce the number of pooled calls needed for verification.
- Enable high-security BLS12-381 (128-bit) proofs natively.
- Further optimize transaction latency.

## 8. Development Environment

- Node: v18+
- Circom: 2.1.0+
- AlgoKit: Latest (LocalNet)

## 9. Summary of Achievements

The platform successfully demonstrates that high-performance ZK-SNARKs can be verified on the Algorand blockchain today using advanced budget management techniques.