# Votrium: Blockchain Verified Voting for Communities Worldwide

Votrium is a lightweight, end-to-end verifiable voting system built on blockchain technology that enables any community to run transparent, tamper-evident elections with minimal infrastructure.

## Table of Contents
- [Problem Statement](#problem-statement)
- [Solution](#solution)
- [Technical Stack](#technical-stack)
- [Smart Contract](#smart-contract)
- [Frontend](#frontend)
- [Setup Instructions](#setup-instructions)
- [Usage](#usage)
- [Testing](#testing)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

## Problem Statement

Despite the digital age, many communities—student unions, homeowner associations, refugee councils, DAOs, and local NGOs—still rely on paper ballots, opaque spreadsheet tallies, or centralized online tools that require blind trust in a single administrator.

**Key pain points:**
- **Lack of transparency**: Voters cannot independently verify that their vote was counted correctly or that the final tally matches the cast ballots.
- **Centralized authority risk**: A single election organizer (or compromised server) can alter results, disenfranchise voters, or manipulate outcomes.
- **High cost & logistics**: Printing ballots, renting venues, and manual counting are expensive and slow, especially for geographically dispersed communities.
- **Limited accessibility**: Paper‑based or in‑person voting excludes overseas members, people with disabilities, or those in low‑bandwidth regions.
- **Sybil vulnerability**: Simple online forms allow multiple fake votes unless heavyweight identity verification is imposed, which many small organizations cannot afford.

These issues erode trust in democratic processes, discourage participation, and can lead to conflict—especially in post‑conflict or transitional societies where credible elections are critical for stability.

## Solution

**Votrium** is a blockchain‑based end‑to‑end verifiable voting system that lets any organization run transparent, tamper‑evident elections with just a smartphone and a crypto wallet. Votes are recorded as immutable on‑chain events; anyone can independently verify the tally via a block explorer, ensuring trust without relying on a central authority.

### Core Guarantees
1. **Verifiability** – Anyone can independently audit the election by inspecting on‑chain events; the tally is mathematically provable from the raw transaction data.
2. **Tamper‑evidence** – Once a vote is recorded on the blockchain, it cannot be altered without re‑mining the entire chain (computationally infeasible).
3. **Accessibility** – Voters need only a smartphone and any crypto wallet (via WalletConnect); no specialized hardware or software installation is required.
4. **Low cost** – Deployed on a Layer‑2 network (Polygon Mumbai testnet for the hackathon; Polygon PoS or Celo for mainnet) where transaction fees are fractions of a cent.
5. **Privacy‑by‑design** – Voter identity is known only to the election administrator (for sybil prevention); the public ledger shows only that an address voted and for which candidate—no personal data is exposed.

## Technical Stack

| Layer | Technology | Rationale |
|-------|------------|-----------|
| **Smart Contract** | Solidity ^0.8.20, Hardhat (compilation, testing, deployment) | Mature, secure, widely audited language; Hardhat provides local Ethereum network for fast iteration. |
| **Blockchain** | Polygon Mumbai Testnet (hackathon) → Polygon PoS or Celo (mainnet) | Low gas fees (< $0.001 per tx), fast finality (~2s), EVM compatibility; enables global accessibility without expensive Ether. |
| **Frontend** | React 18 + Vite (build tool) | Fast hot‑module replacement, tiny production bundle. |
| **Web3 Interaction** | Wagmi (React hooks) + Viem (low‑level Ethereum client) | Modern, modular, tree‑shakable; excellent TypeScript support. |
| **Wallet Connection** | WalletConnect v2 | Works with MetaMask, Trust Wallet, Coinbase Wallet, Rainbow, and many mobile wallets—critical for global reach. |
| **UI Styling** | Tailwind CSS + Headless UI | Utility‑first CSS enables rapid, responsive design; Headless UI provides accessible, unstyled components. |
| **Internationalization** | react‑i18next | Straightforward JSON‑based translation files; we ship English, Spanish, and French (covering > 1.5 B people). |
| **State Management** | Zustand (lightweight) or React Query (for server‑state) | Minimal boilerplate, excellent dev experience. |
| **Deployment** | Vercel (frontend) + Polygonscan verification (contract) | Instant previews, CDN‑delivered, zero‑ops for the hackathon demo. |
| **Testing & CI** | Jest + React Testing Library (frontend); Hardhat + Waffle (contracts) | Ensures reliability; can be extended to GitHub Actions. |
| **Documentation** | Markdown + Storybook (UI components) | Helps judges and future contributors understand the system quickly. |

## Smart Contract

The core of Votrium is the `VotriumVoting` smart contract, located in `contracts/VotriumVoting.sol`.

### Key Features
- **Admin Controls**: Only the contract owner can add candidates, start/end voting, and verify voters.
- **Voter Verification**: Administrators verify voter addresses (off-chain) to prevent sybil attacks.
- **Vote Casting**: Verified voters can cast a vote for an active candidate during the voting period.
- **Immutable Recording**: Each vote is recorded as an on-chain event (`VoteCast`) and updates the candidate's vote count.
- **Transparency**: Anyone can read the contract's `getResults()` function or independently tally the `VoteCast` events on a block explorer.
- **Events**: All significant actions (vote casts, candidate additions, voting period start/end) are emitted as events for easy indexing and auditing.

### Contract Functions
- `addCandidate(string name, string party)`: Add a new candidate (owner only).
- `startVoting()`: Begin the voting period (owner only).
- `endVoting()`: End the voting period (owner only).
- `verifyVoter(address voterAddr)`: Mark an address as verified to vote (owner only).
- `vote(uint256 candidateId)`: Cast a vote for a candidate (verified voters only, during voting period).
- `getCandidate(uint256 id)`: Retrieve candidate details.
- `getResults()`: Get vote counts and names for all candidates.
- `hasVoted(address voter)`: Check if a voter has already voted.

## Frontend

The frontend is a React application located in the `client` directory.

### Key Pages/Components
1. **Landing Page**: Explains Votrium's value proposition and how to get started.
2. **Admin Dashboard**: 
   - Add candidates
   - Start/end voting
   - Verify voter addresses
3. **Voting Interface**:
   - Connect wallet via WalletConnect
   - View list of candidates
   - Cast vote with confirmation modal
4. **Results Page**:
   - Display live tallies from the contract
   - Provide step-by-step instructions for verifying results on Polygonscan
   - Link to block explorer for independent verification
5. **Verification Guide**: Detailed instructions on how anyone can audit the election by examining the `VoteCast` events on a block explorer.

### Features
- **Multilingual Support**: English, Spanish, and French (easy to add more).
- **Accessibility**: Keyboard navigation, ARIA labels, sufficient color contrast (WCAG AA), screen‑reader friendly.
- **Responsive Design**: Works on mobile devices and desktops.
- **Wallet Integration**: Supports any mobile or desktop wallet via WalletConnect v2.
- **Real‑time Updates**: Uses React Query to refetch results after voting period ends.
- **Error Handling**: Clear messages for common issues (not connected, not verified, already voted, etc.).

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Git
- A wallet compatible with WalletConnect (e.g., MetaMask, Trust Wallet)

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/votrium.git
cd votrium
```

### 2. Install Dependencies
#### Smart Contract
```bash
# From the root directory
npm install
```

#### Frontend
```bash
cd client
npm install
cd ..
```

### 3. Configure Environment Variables
Create a `.env` file in the root directory (for Hardhat) and in `client/.env` (for Vite).

#### Root `.env` (for Hardhat)
```env
# Polygon Mumbai testnet RPC URL (get from Alchemy, Infura, or Polygon RPC)
POLYGON_MUMBAI_RPC_URL="https://polygon-mumbai.g.alchemy.com/v2/YOUR_API_KEY"
# Private key of the deployer account (for testing only - never commit real keys!)
PRIVATE_KEY="0xyour_private_key_here"
```

#### Client `.env`
```env
VITE_POLYGON_MUMBAI_RPC_URL="https://polygon-mumbai.g.alchemy.com/v2/YOUR_API_KEY"
VITE_WALLETCONNECT_PROJECT_ID="your_walletconnect_project_id"
```

> **Note**: For the hackathon, you can use public testnet faucets and demo keys. For production, use secure key management.

### 4. Compile the Smart Contract
```bash
npx hardhat compile
```

### 5. Run Tests
```bash
npx hardhat test
```

### 6. Start the Frontend Development Server
```bash
cd client
npm run dev
```
The frontend will be available at `http://localhost:5173` (or another port if 5173 is in use).

## Usage

### For Election Administrators
1. Deploy the `VotriumVoting` contract to Polygon Mumbai (or mainnet) using Hardhat or a deployment script.
2. Verify the contract on Polygonscan (optional but recommended for transparency).
3. Use the Admin Dashboard to:
   - Add candidates (name and optional party affiliation)
   - Start the voting period
   - Verify voter addresses (by checking their wallet address against your voter list)
4. Share the election link with voters.
5. After voting ends, end the voting period and share the results.

### For Voters
1. Visit the election URL.
2. Connect your wallet using WalletConnect.
3. If your address has been verified by the admin, you will see the voting interface.
4. Select a candidate and confirm your vote.
5. After voting, you can check the results page to see the live tally.
6. To verify the election independently, follow the instructions on the Results page to check the `VoteCast` events on Polygonscan.

## Testing

### Smart Contract Tests
Run the Hardhat tests:
```bash
npx hardhat test
```
Tests cover:
- Candidate addition
- Voter verification
- Vote casting (success and failure cases)
- Duplicate vote prevention
- Voting period enforcement
- Results retrieval

### Frontend Tests
```bash
# From the client directory
npm test
```
(Note: Add your own frontend tests as needed.)

## Deployment

### Smart Contract Deployment
1. Configure your `.env` with a valid RPC URL and private key for an account with testnet MATIC.
2. Run the deployment script:
```bash
npx hardhat run scripts/deploy.js --network mumbai
```
3. Note the contract address and verify it on [Polygonscan Mumbai](https://mumbai.polygonscan.com/).

### Frontend Deployment
1. Build the frontend:
```bash
cd client
npm run build
```
2. Deploy the `dist` folder to a static hosting service (Vercel, Netlify, GitHub Pages, etc.).
3. Update the frontend environment variables to point to your deployed contract address and RPC URL.

## Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository.
2. Create a new branch for your feature or bugfix.
3. Make your changes.
4. Ensure tests pass.
5. Submit a pull request.

Please read our [Contributing Guidelines](CONTRIBUTING.md) for more details.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Inspired by the need for transparent voting in community organizations.
- Built using Hardhat, Wagmi, Viem, WalletConnect, Tailwind CSS, and React.
- Special thanks to the open-source blockchain community for their tools and libraries.

---

**Votrium: Where every vote matters, permanently.** 🗳️🔒