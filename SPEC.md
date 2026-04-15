# ZK DigiLocker — Technical Specification

> **Last Updated:** April 2026
> **Status:** Fully Implemented — Final Optimizations

## 1. System Overview

ZK DigiLocker is a multi-contract ecosystem on Algorand designed for privacy-preserving identity verification. It uses Zero-Knowledge Proofs (ZKP) to ensure that sensitive identity data never leaves the user's device while still allowing on-chain verification of claims.

## 2. Proof System

### Current Architecture
- **System:** Groth16 (BN254)
- **Rationale:** 
  - Optimized for the current Algorand Virtual Machine (AVM).
  - Small proof size (3 G1/G2 points).
  - Efficient client-side proof generation using `snarkjs`.

## 3. Circuit Specifications

### age_check.circom ✅ COMPLETED
- **Condition:** `birth_year + 18 <= current_year` (plus month/day logic).
- **Private Inputs:** `birth_year`, `birth_month`, `birth_day`.
- **Public Signals:** `min_age`, `current_year`, `current_month`, `current_day`.
- **Constraints:** Optimized R1CS constraints for AVM budget.

### kyc_verified.circom ✅ COMPLETED
- **Condition:** `VerifySig(Document_Hash, Issuer_PK, Signature) == 1`.
- **Private Inputs:** `doc_number`, `doc_hash`, `issuer_sig`, `m_pk`.
- **Public Signals:** `kyc_status_hash`, `issuer_pk`.

## 4. Smart Contract Specifications

### Verifier Contract
- **Status:** Functional — Implements cryptographic verification logic on the AVM.
- **Protocol**: Groth16 Verification via Puya TypeScript.
- **Verification Strategy**: Uses sophisticated **Budget Pooling** (grouping multiple application calls) to successfully execute the pairing checks required for ZK-SNARKs.

### Vault Storage
- **Status**: Functional — Implements Algorand **Box Storage** to securely store document anchors.
- **Access Control**: Owner-based permissioning for metadata management.

## 5. Client-Side SDK

- **`generateProof(inputs: CircuitInputs, circuit: string): ZKProof`** — Wrapper for `snarkjs` fullProve.
- **`buildVerifyCall(proof: ZKProof, signals: BigInt[]): AtomicTransactionComposer`** — Builds the group transaction for pooled computational budget.

## 6. Security Model

- **Data Privacy:** User's exact identity details (DOB, ID numbers) are NEVER transmitted or stored.
- **Verification Privacy:** Only the mathematical validity of the claim is revealed on-chain.
- **Replay Protection:** Public signals include user-specific nonces and address bindings.

## 7. Performance & High-Performance Roadmap

We have reached full functional parity with the project's goals. Further enhancements are aligned with the **Algorand Protocol Update (Budget Increase)**.

| Feature | Current Implementation | Post-Budget Update |
|---------|------------------------|-------------------|
| Budget Strategy | Manual Budget Pooling (ATC) | Native High-Budget Transactions |
| Circuit Complexity | Optimized Groth16 | Support for even larger ZK-SNARKs |
| Gas Efficiency | ~160 pooled calls | Significantly fewer required calls |

## 8. Testing

- **Smart Contracts:** AlgoKit with Vitest on LocalNet.
- **ZK Logic:** `circom-tester` for constraint validation.
- **Integration:** E2E verification from frontend to the AVM.

## 9. Implementation Status Summary

| Module | Status | Location |
|---------|--------|------|
| Frontend UI | ✅ Complete | `src/app/` |
| Wallet Integration | ✅ Complete | `src/context/WalletContext.tsx` |
| Convex Backend | ✅ Complete | `convex/` |
| Document Hashing | ✅ Complete | `src/app/documents/page.tsx` |
| ZK Circuits | ✅ Complete | `circuits/` |
| On-Chain Verifier | ✅ Complete | `SmartContracts/ZkVerifier/` |
| Box Storage | ✅ Complete | `SmartContracts/Vault/` |