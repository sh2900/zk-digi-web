import * as snarkjs from "snarkjs";

/**
 * Recursively converts string values in an object to BigInts if they are numeric.
 */
function stringValuesToBigints(obj: any): void {
  for (const key in obj) {
    if (typeof obj[key] === "string" && /^\d+$/.test(obj[key])) {
      obj[key] = BigInt(obj[key]);
    } else if (typeof obj[key] === "object" && obj[key] !== null) {
      stringValuesToBigints(obj[key]);
    }
  }
}

/**
 * Reorders G2 uncompressed bytes for BN254 according to snarkjs-algorand pattern.
 */
function reorderG2UncompressedBN254(uncompressed: Uint8Array): Uint8Array {
  const x1 = uncompressed.subarray(0, 32);
  const x0 = uncompressed.subarray(32, 64);
  const y1 = uncompressed.subarray(64, 96);
  const y0 = uncompressed.subarray(96, 128);
  const reordered = new Uint8Array(128);
  reordered.set(x0, 0);
  reordered.set(x1, 32);
  reordered.set(y0, 64);
  reordered.set(y1, 96);
  return reordered;
}

/**
 * Encodes a Groth16 SnarkJS proof for Algorand AVM consumption.
 * Uses snarkjs curves directly to avoid fs dependency issues in browser.
 */
export async function encodeGroth16Bn254ProofForAlgo(proof: any) {
  const p = JSON.parse(JSON.stringify(proof));
  stringValuesToBigints(p);

  const curve = await (snarkjs as any).curves.getCurveFromName("bn128");

  const piA = curve.G1.fromObject(p.pi_a);
  const piABytes = curve.G1.toUncompressed(piA);

  const piC = curve.G1.fromObject(p.pi_c);
  const piCBytes = curve.G1.toUncompressed(piC);

  const piB = curve.G2.fromObject(p.pi_b);
  const piBUncompressed = curve.G2.toUncompressed(piB);
  const piBBytes = reorderG2UncompressedBN254(piBUncompressed);

  await curve.terminate();

  return {
    piA: piABytes,
    piB: piBBytes,
    piC: piCBytes
  };
}