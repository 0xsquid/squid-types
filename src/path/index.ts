import { Dex, DexName } from "../dexes";
import { ChainData, ChainType } from "../chains";
import { ActionType, FillerAddresses } from "../routes";
import { Token } from "../tokens";
import { WrapperType } from "../wrappers";
import { BridgeType } from "../bridges";

export interface PathInternal {
  fromChain: string;
  fromToken: string;
  toChain: string;
  toToken: string;
  actions: PathActionInternal[];
  graph?: string;
}

export interface Path {
  fromChain: ChainData;
  fromToken: Token;
  toChain: ChainData;
  toToken: Token;
  actions: PathAction[];
  graph?: string;
}

export interface PathActionInternal {
  type: ActionType;
  chainType: ChainType;
  fromChainId: string;
  toChainId: string;
  fromToken: string;
  toToken: string;
  data: Record<string, any>;
  graph?: string;
}

export interface Buckets {
  [key: number]: string;
}

export interface ActionBaseData {
  dex: DexName | Dex;
  chainId: string;
  slippage: number;
  path: string[];
  custom: Record<string, any>;
  type: WrapperType | BridgeType;

  // pools
  poolFee: number;
  poolId: string;
  isStable: boolean;
  exchangeId?: string;
  exchangeProvider?: string;
  reserve?: string;
  osmosisPools: {
    poolId: string;
    tokenOutDenom: string;
  }[];
  buckets: Buckets;
  tickSpacing: number;
  binStep: number;
  factory?: string;

  // wrappers
  address: string;
  wrapper: string;
  coinAddresses: string[];

  // bridges
  name: string;

  // rfq
  provider: string;
  liquidityProvider: string;
  fillerAddress?: string;
  fillerAddresses?: FillerAddresses;
}

export interface PathAction {
  type: ActionType;
  chainType: ChainType;
  fromChain: ChainData;
  toChain: ChainData;
  fromToken: Token;
  toToken: Token;
  data: ActionBaseData;
}

export enum PathFeature {
  includeCoralPaths = "1",
  onlyCoralPaths = "2",
  includeCoralV2Paths = "3",
  onlyCoralV2Paths = "4",
  includeCoralV2PreHooks = "5",
  includeCoralV2PostHooks = "6",
  isExactOutput = "7",
  includeRelayPaths = "8",
  // CoralV2 Solana Jupiter hooks (ISS-2430): separate from 5/6 so integrators are gated per chain type
  includeCoralV2SolanaPreHooks = "9",
  includeCoralV2SolanaPostHooks = "10",
  // XRPL native-DEX single-chain swaps (ISS-2402)
  includeXrplSingleChainSwaps = "11",
  // CoralV2 XRPL native-DEX hooks (ISS-2471): gated per chain type like the Solana ones
  includeCoralV2XrplPreHooks = "12",
  includeCoralV2XrplPostHooks = "13",
  // Stellar native-DEX single-chain swaps (ISS-2403)
  includeStellarSingleChainSwaps = "14",
  // CoralV2 Stellar native-DEX hooks (ISS-2472): gated per chain type like the Solana / XRPL ones
  includeCoralV2StellarPreHooks = "15",
  includeCoralV2StellarPostHooks = "16",
  // External DEX aggregator legs, provider-neutral
  includeDexAggregators = "17",
  // Add more features as needed
}

export interface PathParams {
  fromChainId: string;
  toChainId: string;
  fromToken: string;
  toToken: string;
  amountInUsd: number;
  tokenAmount: number;
  features?: PathFeature[];
  includeDexes?: string[];
  excludeDexes?: string[];
}
