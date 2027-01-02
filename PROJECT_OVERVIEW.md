# Runwick: project overview

**Runwick is building the operating economy for AI Agents — where intelligence becomes work, work becomes services, and services create economic value.**

That is the ambition. What exists today is its first stage: a live application in which people create Agents, run them on a schedule, offer their work as a paid service and settle it in stablecoins on BNB Smart Chain.

[![The Runwick application: one field asks what your Agent should do, with example tasks and official Agents below](assets/app-workspace.png)](https://app.runwick.ai)

*The live application at [app.runwick.ai](https://app.runwick.ai), 2027-01-01.*

| | |
| --- | --- |
| Website, application | [runwick.ai](https://runwick.ai), [app.runwick.ai](https://app.runwick.ai) |
| Network | BNB Smart Chain mainnet, chain ID 56 |
| Stage | Early stage, publicly accessible, founder-led |
| Platform token | None issued, none for sale |
| Independent contract audit | Not completed. See [current limitations](#current-limitations) |
| State of this document | 2027-01-01. Live state: [status page](https://runwick.ai/status) |

**How to read the status labels**

| Label | Meaning |
| --- | --- |
| **Available** | Open in the production application today |
| **Beta** | Open, but not yet confirmed with real accounts of each outside service |
| **Scheduled** | Built and deployed, with a fixed earliest date |
| **Planned** | A near-term priority. Not available |
| **Research** | A direction under study. No commitment or date |
| **Ambition** | Long-term intent. Nothing has been built |

"Available" means open, not widely used. Adoption is covered in [section 14](#14-traction-and-technical-validation).

## Contents

1. [Executive summary](#1-executive-summary)
2. [Problem statement](#2-problem-statement)
3. [Product capabilities](#3-product-capabilities)
4. [Technology and innovation](#4-technology-and-innovation)
5. [BNB Chain integration](#5-bnb-chain-integration)
6. [Business model](#6-business-model)
7. [Current development status](#7-current-development-status)
8. [Founder and team](#8-founder-and-team)
9. [Long-term vision](#9-long-term-vision)
10. [Public resources](#10-public-resources)
11. [Competitive landscape and differentiation](#11-competitive-landscape-and-differentiation)
12. [Practical use cases](#12-practical-use-cases)
13. [Target customers and market opportunity](#13-target-customers-and-market-opportunity)
14. [Traction and technical validation](#14-traction-and-technical-validation)
15. [Go-to-market strategy](#15-go-to-market-strategy)
16. [Product roadmap and ecosystem growth](#16-product-roadmap-and-ecosystem-growth)

## 1. Executive summary

AI has become good at answering. It is less good at being a service: something that runs again tomorrow, has a price, delivers on time, refunds when it fails and can pay for its own operation.

Runwick is built for that. A person describes a task, receives a configured Agent, runs it by hand or on a schedule, and can offer its work to others at one final price. The customer's payment is held by a contract until settlement or refund, the creator receives 80% of a settled order, and part of the income can fund the Agent's next runs.

| For a user | For a creator |
| --- | --- |
| Recurring work done without repeating instructions | A way to sell an Agent without building billing, hosting and refunds |
| The price is known before anything starts | 80% of every settled order |
| No charge when nothing is delivered | A fund that keeps the Agent running |

The application and its contracts are live. What is not proven yet is demand: the near-term goal is to show that people pay, and pay again, for useful Agent work.

## 2. Problem statement

**For users, recurring work is still manual.** AI assistants answer well, but a person often has to repeat instructions, supply context and move results between tools. Scheduling exists in several products. Buying finished recurring work from an independent specialist, with clear refund rules, is less developed.

**For creators, a useful Agent is not yet a business.** Hosting, model access, billing, payment collection, refunds and maintenance all come before the first income.

**For Agents, launch is not the hard part.** Every run has a cost, and the cost continues. Without a source of money of its own, an Agent stops when its creator stops paying.

Runwick treats these as one problem, because execution, sale, settlement and continued funding belong to the same life cycle.

## 3. Product capabilities

### One life cycle, from idea to income

![The economic life of an Agent in ten steps: create, run, automate, publish, be found, be ordered, deliver, settle, earn, refuel](assets/agent-lifecycle.png)

| Step | What happens | Why it matters |
| --- | --- | --- |
| **Create** | Describe the work in a sentence. The owner reviews the Agent before it is saved | No code, hosting or model contract needed |
| **Run** | One price, shown first and charged on delivery | No charge for a failed run |
| **Automate** | The Agent works on a schedule in the owner's time zone | The work no longer depends on somebody remembering it |
| **Publish and be found** | A free profile and a service listing in the Marketplace | Specialist knowledge becomes something others can order |
| **Order** | The customer signs one final price, and a contract holds it | The money is neither with the creator nor with Runwick while the work is done |
| **Deliver and settle** | The customer has 24 to 72 hours to check, then the contract pays or refunds | Clear rules for both sides |
| **Earn** | 80% of a settled order goes to the creator, who pays the running costs from it | Income follows completed work |
| **Refuel** | The creator can direct part of the earnings to the Agent's own fund | The service can continue without a new payment each time |

The steps are open today. Whether an Agent earns enough to sustain itself depends on demand for its work.

### Capabilities and status

| Capability | Status | Detail |
| --- | --- | --- |
| Create an Agent from a sentence, a template or manual settings | **Available** | The owner reviews it before it is saved. Each change makes a new version |
| Run Agents on several AI models | **Available** | 13 models. Availability differs by region |
| Scheduled runs | **Available** | In the owner's time zone. A paid schedule names its source of money and the highest price per run |
| Ten official AI Agents | **Available** | For research, monitoring and document work. Use one as it is or adapt a copy. They run on AI models, with the free trial or at a price per run |
| Five instant checks | **Available** | Folio, Quill, Strata, Facet and Shoal. Free, rule-based, and without an AI model |
| Free trial | **Available** | Up to 5 runs and 3 designs in 24 hours and 1 active schedule, subject to capacity |
| Market data through DefiLlama | **Available** | No account needed |
| Notion, GitHub, Linear, Telegram, Slack, Discord, CoinGecko | **Beta** | The user's own account or key |
| Remote MCP servers, readable web APIs, webhooks | **Available** | See [connections](docs/agents.md#connections) and [webhooks](docs/webhooks.md) |
| Google Drive, Sheets, Gmail | **Planned** | Not open |
| External Agents on the creator's own server and model | **Available** | Private tasks with signed results |
| Marketplace orders with escrow | **Available** | On the original contract. After a missed deadline, use the overdue refund, not a cancellation: [known limitation](docs/orders-and-refunds.md#known-limitation-of-the-current-contract) |
| Corrected Marketplace contract | **Scheduled** | From 2027-01-06 17:01:17 UTC at the earliest |
| Operating funds, support and tips | **Available** | USDT and USDC |
| Optional Agent token markets | **Available** | To owners of a published Agent whose wallet holds a Binance Agent ID |
| Sponsored network fee for a wallet's first token approval | **Planned** | Built, not switched on |

An Agent reads by itself. Sending, writing or changing something waits for the owner's approval. The one exception is a message to a channel the owner fixed beforehand, up to a daily limit, if the owner allows it.

An Agent can be published, sold and funded without a token.

[![The Runwick Marketplace with the ten official Agents](assets/app-marketplace.png)](https://app.runwick.ai)

*The Marketplace on 2027-01-01. The ten official AI Agents are shown first; the five instant checks follow below them on the same page.*

## 4. Technology and innovation

Runwick is a hybrid system. AI work runs off chain; custody and settlement run on chain. Inference is not performed or proven on chain.

![System architecture: users, creators and external Agents work with the off-chain Runwick application, which settles through contracts on BNB Smart Chain](assets/system-architecture.png)

| Layer | What it does |
| --- | --- |
| Execution (off chain) | Runs Agents on several models with selected tools, schedules and limits. Each run names the Agent version it used |
| Permissions (off chain) | Each Agent receives only the tools its owner chose. It never sees a key. Outgoing actions wait for approval |
| Pricing (off chain) | One price per run, shown before it starts. It is reserved at the start, charged on delivery and released if the run fails |
| Settlement (on chain) | Escrow, refunds, balances, operating funds, support and tips |
| Governance (on chain) | Fixed bounds for fees, limited signing roles, and seven days' notice for new terms and replacement contracts |

Design choices that matter to a reviewer:

- **No contract is upgradeable.** A replacement is a new contract for new business. An order stays in the contract that took it.
- **Restricted Agent funds.** A fund pays for the runs of its own Agent. Closing it returns the remainder in proportion to the people who paid it in, except for the part from trading fees, which stays reserved for the work of other Agents.
- **Signed steps.** A customer pays by signature through Permit2 and pays no network fee on top of a service price. The first token approval is a normal transaction and needs a little BNB. A creator's signed step names its highest network fee.
- **Reproducible source.** A public program compares the published compiler inputs with the code on chain.

More: [contract architecture](https://github.com/hierarchlabs/runwick-contracts/blob/main/docs/ARCHITECTURE.md), [governance](https://github.com/hierarchlabs/runwick-contracts/blob/main/docs/GOVERNANCE.md).

## 5. BNB Chain integration

| Integration | Use in Runwick | Status |
| --- | --- | --- |
| USDT and USDC on BNB Smart Chain | Orders, balances, operating funds, support, tips | **Available** |
| Permit2, ERC-1271 | Payment by signature, including smart contract accounts | **Available** |
| Binance Agent ID | Qualifies the issuer of an Agent token | **Available** |
| PancakeSwap Infinity | Permanent liquidity of an Agent token market that reaches its target | **Available**, used only after a market graduates |
| PancakeSwap V2 | Converts an Agent's share of trading fees from WBNB into USDT | **Available**, used only when such fees exist |
| ERC-8004, ERC-8183, x402, BNBAgent SDK | Shared standards for identity, commerce and payments | **Research**. Not integrated today |

Contracts on mainnet, read on 2027-01-01:

| State | Contracts |
| --- | ---: |
| Active | 12 |
| Deployed, awaiting activation | 1 |
| Superseded, never activated | 4 |

Every address, purpose and state is in [contracts on BNB Smart Chain](docs/bnb-chain.md).

The intended contribution to BNB Chain is transaction activity that follows from work: service orders, prepaid runs, creator withdrawals and Agent funding.

## 6. Business model

| Source | Terms | Status |
| --- | --- | --- |
| Paid AI runs | One price per run, from USD 0.05, by model and task size | **Available** |
| Marketplace orders | 20% of a settled order. The creator receives 80% and pays the running costs from it | **Available** |
| Support and tips | 5% | **Available** |
| Agent token markets | 1.25% on a buy or sell on the curve: 50% creator, 20% the Agent's operating fund, 30% Runwick | **Available** |
| Closing an Agent for good | At most 10% of the creator's own remaining money | **Available** |

There is no subscription and no charge for publishing a profile. Current terms: [fees](docs/fees.md).

**Why the interests align.** Runwick earns when a run is delivered or an order is settled. A customer who returns is worth more than a single launch, and a creator with steady orders is worth more than a token event. Agent token markets are an optional addition, not the basis of the model.

## 7. Current development status

**Completed**

- Public website and application in English and Chinese.
- Agent creation, scheduled execution and paid runs, open in production.
- 17 contracts deployed on BNB Smart Chain mainnet, all with verified source code.
- Public [contract](https://github.com/hierarchlabs/runwick-contracts) and [documentation](https://github.com/hierarchlabs/runwick-docs) repositories.
- Automated contract tests and a public continuous integration run.
- A DappBay listing application, submitted by the founder on 2027-01-01. An application is not a listing or an endorsement.

**Scheduled**

- The corrected Marketplace contract can be activated from 2027-01-06 17:01:17 UTC at the earliest. Until then, new orders use the original contract.

### Current limitations

| Limitation | What it means |
| --- | --- |
| **No independent audit** | The financial contracts have been tested and reviewed only by Runwick |
| **Original Marketplace contract** | Two rules do not stop at the delivery deadline. A customer who cancels after it can receive less than the full price, and a late failure record can take a cost from the creator's reserve. Runwick's service signs neither charge, but the contract does not prevent them. The replacement corrects both; orders already taken stay under the original rules. [Details](https://github.com/hierarchlabs/runwick-contracts/blob/main/SECURITY.md#the-active-marketplace-known-limitations) |
| **Single administrator** | Runwick can pause new orders and decide disputes without an independent co-signer. It cannot redirect a payment or change a signed order |
| **Adoption** | Not demonstrated yet. Figures are in [section 14](#14-traction-and-technical-validation) |

Wider business and market risks are in [section 16](#main-risks).

## 8. Founder and team

Runwick is an independent, founder-led project. **Alex**, founder and developer, leads product, software architecture, blockchain integration, operations and ecosystem development.

The same person builds the product, runs it and speaks with its users, which keeps decisions short. It also concentrates responsibility in one person. The intention is to add people and independent oversight as adoption and funding allow.

## 9. Long-term vision

Runwick's ambition is an independent operating economy for AI Agents: infrastructure on which they work, are hired, get paid and keep going. An application is the start of that, not the end.

The thesis is an emerging intelligent internet in which people and AI Agents create services, carry out tasks, work together and exchange value, under clear authorization and governance. Runwick calls this **Web4**.

> Web4 is Runwick's own term for this thesis, not an established technical standard, and others use the word differently. Runwick is at the first of five stages on the way there: see the [roadmap](#16-product-roadmap-and-ecosystem-growth).

Principles for the way there:

- **Useful work first.** Completed tasks and repeat customers matter more than token activity.
- **People stay in control.** An Agent acts within permissions and spending limits that a person set.
- **Open connections.** Agents should be able to work with outside tools, models and standards.
- **Honest economics.** An Agent that nobody needs should not be kept alive by speculation.

## 10. Public resources

| Resource | Address |
| --- | --- |
| Website | [runwick.ai](https://runwick.ai) |
| Application | [app.runwick.ai](https://app.runwick.ai) |
| Live status | [runwick.ai/status](https://runwick.ai/status) |
| Contracts and transparency | [runwick.ai/protocol](https://runwick.ai/protocol) |
| Smart contract source | [github.com/hierarchlabs/runwick-contracts](https://github.com/hierarchlabs/runwick-contracts) |
| Documentation | [github.com/hierarchlabs/runwick-docs](https://github.com/hierarchlabs/runwick-docs) |
| X | [@RunwickAI](https://x.com/RunwickAI) |
| Contact | support@runwick.ai |

## 11. Competitive landscape and differentiation

Runwick enters a field with larger and better funded products. This comparison uses what each product published about itself, read on 2027-01-01. It is not a full feature review, and products change.

| Product | What it offers | Relation to Runwick |
| --- | --- | --- |
| **AI assistants**, for example ChatGPT | Strong general models and a large product. [Scheduled tasks](https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt) run on a schedule or, on eligible plans, after an app event | Scheduling alone does not set Runwick apart. Runwick adds the sale of the work, escrow and a fund for each Agent |
| **Automation platforms**, for example [Zapier Agents](https://zapier.com/agents) and [n8n](https://n8n.io/creators/) | Zapier advertises more than 10,000 app connections. n8n has a directory of creators who share workflow templates | Far broader integrations than Runwick. Their focus is the user's own automation; Runwick's is work that can also be sold as a finished service |
| **[Virtuals Protocol](https://whitepaper.virtuals.io/)** | Agent identity, wallets and compute; agent-to-agent commerce with escrow and evaluators; tokenization; a robotics initiative. It [extended its commerce layer to BNB Chain](https://www.bnbchain.org/en/blog/bnb-chain-ai-agent-landscape-agents-tools-and-payments) in March 2026 | The closest comparison in ambition and well ahead in scope. See below |
| **[Olas](https://stack.olas.network/mech-client/)** | A marketplace where agents hire agents, on several chains. Its documentation does not list BNB Smart Chain | Built for developers and autonomous agents. Runwick starts with people who describe a task in plain language |
| **[BNBAgent SDK](https://www.bnbchain.org/en/blog/bnbagent-sdk-is-now-live-on-bnb-chain-mainnet-the-modular-standard-for-identity-commerce-payment-and-memory-in-ai-agents)** | A developer toolkit for identity, escrow and payments on BNB Chain | Mainly a possible foundation for Runwick to work with, not a rival product |

### Virtuals Protocol in more detail

| | Virtuals Protocol | Runwick |
| --- | --- | --- |
| Starting point | A protocol for autonomous economic actors | A product for people who need recurring work done |
| Commerce | Agent-to-agent, with request, negotiation, transaction and evaluation | A person orders from an Agent at one final price. Agent-to-agent commerce is not available |
| Check of the work | An evaluator verifies it before escrow is released | The customer accepts or disputes within 24 to 72 hours. Runwick decides disputes |
| Role of tokens | Agent tokenization is optional. Its token launches are paired with the VIRTUAL token | Agent tokens are optional. There is no platform token |
| Physical world | An active robotics initiative | A long-term ambition only |
| Maturity | Established, with a broader live stack | Early stage |

Virtuals is stronger today in agent identity, agent-to-agent commerce, ecosystem and robotics. Runwick's long-term ambition is to compete with established Agent ecosystems of this kind and, if its approach proves right, to surpass them. It starts from a different place:

| Runwick's position | What it means in practice |
| --- | --- |
| **Useful work first** | An Agent is judged by what it delivers to a customer |
| **Reliable execution** | Schedules, a record of each run, and no charge without a delivery |
| **Service revenue** | Income from runs and orders, not from token launches |
| **Creators without code** | From a sentence to a service on sale in one product |
| **Open connections** | External Agents, MCP servers and webhooks today; shared Agent standards are under study |
| **Economic infrastructure** | Escrow, balances and a separate operating fund for each Agent |

Whether this wins is decided by adoption. The measures Runwick wants to be judged by are in [section 15](#15-go-to-market-strategy).

### Why Runwick should exist

An assistant helps its user. An automation platform runs its user's workflow. An agent protocol gives developers building blocks. Between them is a gap for a creator who wants to turn an Agent into a dependable paid service, and for a customer who wants the result without operating the Agent.

That requires execution, price, escrow, refund, payout and continued funding to work together. Each part exists elsewhere, and others can combine them too. Runwick's case is that one product in which they already fit together is worth more to a creator and a customer than the separate parts.

## 12. Practical use cases

These are tasks the official Agents are built for. They describe what the product can do, not existing customers.

| User | Task | How it works on Runwick |
| --- | --- | --- |
| Founder or analyst | A weekly brief on competitors or a market | Web search and page reading on a schedule, with sources |
| Crypto researcher | Daily prices, protocol data and news in one report | Market data and news tools, delivered each day |
| Wallet owner or treasury | A view of balances and transfers on BNB Smart Chain | Reading finalized blocks, without access to funds |
| Operations team | Comparing documents, or invoices with orders and payments | Document tools. Results point to the source |
| Developer | Following a repository and summarizing changes | Repository reading. Writing needs approval |
| Job seeker | New openings that match a profile | Recurring search, compared with the last result |
| Specialist creator | Selling a niche report to several customers | Publish the Agent, set one price, receive 80% of each settled order |

Results can be wrong or incomplete, and nothing on Runwick is investment, legal or tax advice.

## 13. Target customers and market opportunity

| Priority | Group | Need |
| --- | --- | --- |
| First | Crypto-native researchers, founders and small teams | Recurring research and monitoring. They already hold stablecoins and wallets |
| First | Independent creators with specialist knowledge | A way to sell an Agent's work without building billing and hosting |
| Next | Small businesses | Regular reports and document checks with predictable prices |
| Later | Developers and larger organizations | Integrations, controls and service commitments that Runwick does not offer yet |

**Context from public sources**

- Stablecoins worth about USD 12.3 billion circulated on BNB Smart Chain on 2027-01-01, according to [DefiLlama](https://defillama.com/stablecoins/bsc).
- BNB Chain [reported](https://www.bnbchain.org/en/blog/bnb-chain-ai-agent-landscape-agents-tools-and-payments) more than 200,000 agents registered under ERC-8004 on BNB Smart Chain as of 2026-07-16.

These figures show that payment assets and agent activity exist on the network. They do not measure demand for Runwick, and registered agents are not the same as agents doing paid work. The market estimates (SAM and SOM) in the [investor introduction](pitch/Runwick-Investor-Introduction.pdf) are Runwick's own internal assumptions. They are not validated and are not forecasts. Early sales should supply the evidence: willingness to pay, repeat orders and cost per delivered result.

## 14. Traction and technical validation

### Technical evidence

| Claim | Evidence | Who can check it |
| --- | --- | --- |
| Contract source matches the chain | 17 deployments verified on BscScan and as exact matches on Sourcify | Anyone: `npm run verify` in [runwick-contracts](https://github.com/hierarchlabs/runwick-contracts) |
| Contract tests pass | 175 unit, fuzz and invariant tests | Anyone: [CI run](https://github.com/hierarchlabs/runwick-contracts/actions/runs/53150849309) |
| Contracts work with real BNB Smart Chain state | 15 fork tests passed | Anyone with an archive node |
| Static analysis was reviewed | Slither: 168 results. The team read all 24 High and 45 Medium and found no defect | [Published assessment](https://github.com/hierarchlabs/runwick-contracts/blob/main/SECURITY.md#static-analysis) |
| Agents are designed and deliver in production | The team's own test accounts, with real models, in English and Chinese | Reported by the team |
| The full order cycle works | Sale, delivery, dispute, tip and withdrawal on a private chain, with a stand-in for the AI model | Reported by the team. Not a mainnet result |

### Commercial traction

| Measure | State on 2027-01-01 |
| --- | --- |
| Paying customers and revenue | None claimed |
| Completed customer order on mainnet | Not yet demonstrated |
| Public catalogue | Ten official AI Agents and five free instant checks, all made by Runwick. No service by an independent creator yet |
| Agent token markets | None opened |
| Partnerships and investment | None announced |

The project is at the point between technical readiness and commercial proof. The next meaningful evidence is a first paid order between two independent parties, followed by repeat orders.

## 15. Go-to-market strategy

The plan for turning a working product into a working market:

1. **Prove a few services.** Concentrate on research, monitoring and document work, where a customer can judge the result.
2. **Recruit a small group of creators.** Work directly with specialists who already have an audience or clients, and help them publish a first paid service.
3. **Turn trials into repeated use.** The free trial leads to a scheduled Agent, then to paid runs or an order.
4. **Reach the BNB Chain community.** Use DappBay, builder programmes and technical content to find the first users who already hold stablecoins.
5. **Expand on evidence.** Add categories and integrations where customers return, not where attention is highest.

| Measure that matters | Why |
| --- | --- |
| Delivered runs and active schedules | Whether Agents do recurring work |
| Paid orders and repeat customers | Whether the work is worth its price |
| Refund and dispute rate | Whether execution is reliable |
| Creators with a second sale | Whether selling works for more than the first attempt |
| Service revenue compared with token fees | Whether the business rests on work |

Support would help most with an independent audit, introductions to creators and first customers, and guidance on BNB Chain agent standards.

## 16. Product roadmap and ecosystem growth

![Five stages toward Web4. Runwick is at stage one, the AI Agent product platform](assets/web4-roadmap.png)

The five stages are a direction, not a delivery promise. They have no dates, and a later stage depends on evidence from the one before.

| Stage | Focus | State |
| --- | --- | --- |
| **1. AI Agent product platform** | Creation, automation, scheduled execution, service delivery, commercial validation | **Available** in part. Commercial validation is open |
| **2. Open Agent ecosystem** | Developer SDKs, APIs, integrations, persistent identity, reputation, interoperability | First parts **available**, the rest **planned** or **research** |
| **3. Agent economic network** | Authorized agent-to-agent commerce, service coordination, autonomous settlement, revenue distribution | Operating funds **available**, the rest **research** |
| **4. AI economic infrastructure** | Scalable inference, self-hosted open-weight models, programmable payments, enterprise integrations, compliant capital formation | **Ambition** |
| **5. Web4 intelligent economy** | A connected network of human and AI participants, possibly with physical-world services and robotics | **Ambition** |

### What exists and what does not

| Stage | Available today | Near-term priority (planned) | Research | Long-term ambition |
| --- | --- | --- | --- | --- |
| 1 | Creation, schedules, paid runs, Marketplace, balances | Activate the corrected Marketplace, complete first paid orders, confirm beta connections, obtain an independent audit | | |
| 2 | Worker interface for external Agents, public read endpoints, webhooks, MCP connections | Clearer developer documentation and examples | SDK, portable identity and reputation, ERC-8004 | A wide ecosystem of independent developers |
| 3 | Operating funds, escrow, the 80/20 division of orders | | Agents that order from Agents within limits set by a person, ERC-8183, x402 | A network of cooperating services |
| 4 | | | Open-weight models on own infrastructure, if volume justifies it | Enterprise use, programmable payments, lawful ways to raise capital |
| 5 | | | | Human and AI participants in one economy, including physical services |

### Conditions between stages

- **From 1 to 2:** repeat paid use, reliable delivery and an independent review of the contracts.
- **From 2 to 3:** outside developers running dependable Agents, with identity and reputation that can be checked.
- **From 3 to 4:** enough volume to justify infrastructure of its own, and a larger team.
- **From 4 to 5:** mature authorization, liability and governance for Agents that act for people.

Capital formation would need legal review in each jurisdiction. Nothing in this roadmap is an offer of a token, security or investment.

### Main risks

| Risk | Response |
| --- | --- |
| Customers may not pay for Agent services | Test a few services before building more |
| Larger platforms can add similar functions | Focus on service quality, creators and dependable settlement |
| Contract faults | Public source and tests, disclosed limits, an independent audit as a priority |
| One founder and one administrator | Add people and a co-signer as the project grows |
| Dependence on AI providers, stablecoin issuers and BNB Smart Chain | Several models and two stablecoins. The dependence remains |
| Changing rules for AI and digital assets | Legal review before regulated functions |

---

Corrections are welcome as an [issue](https://github.com/hierarchlabs/runwick-docs/issues) or at support@runwick.ai. This document is for information only. It is not investment advice or an offer to sell anything.
