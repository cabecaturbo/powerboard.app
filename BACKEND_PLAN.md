# NBA Power Rankings Backend - Implementation Plan

**Goal:** Build the simplest possible backend for an NBA power rankings app, deployed on Vercel, that:
- Runs a daily job to fetch NBA data
- Computes team + player power rankings using a proprietary algorithm called NBAPRO-1.0
- Stores the latest rankings in Vercel KV
- Exposes a single public API endpoint for the mobile app to consume

**Principle:** Always choose the easiest, most maintainable option and let Cursor do the heavy lifting.

---

## HIGH-LEVEL ARCHITECTURE

- **Backend:** Next.js 14+ with App Router (TypeScript) deployed on Vercel
- **Storage:** Vercel KV for a single "latest rankings" JSON document
- **Scheduler:** Vercel Cron hitting an internal API route once per day
- **Data source:** https://www.balldontlie.io (NBA stats)

---

## IMPLEMENTATION TASKS

### 1. PROJECT SETUP

**1.1 Initialize Next.js Project**
- Scaffold a minimal Next.js 14+ app with TypeScript and App Router
- Use `src/` directory structure
- No frontend UI required beyond default placeholders - focus on APIs

**1.2 TypeScript Configuration**
- Ensure TypeScript is configured
- Use `strict` mode that's reasonable but not overly strict

**1.3 Install Dependencies**
- `@vercel/kv` - Vercel KV client
- Native `fetch` is fine in Next.js (no extra library needed)
- Keep package.json minimal

**Files to create/modify:**
- `package.json` - Minimal dependencies
- `tsconfig.json` - TypeScript configuration
- `next.config.js` - Next.js configuration

---

### 2. FOLDER & FILE STRUCTURE

Create the following structure:

```
src/
  app/
    api/
      current-nba-rankings/
        route.ts                    # Public API endpoint
      internal/
        fetch-nba-rankings/
          route.ts                  # Internal cron endpoint
  lib/
    nbaTypes.ts                     # TypeScript types
    nbaProAlgo.ts                   # NBAPRO-1.0 algorithm
    nbaRankings.ts                  # Ranking computation logic
    kv.ts                           # Vercel KV utilities
  config/
    env.ts                          # Environment variable validation
vercel.json                         # Vercel configuration (cron jobs)
README.md                           # Documentation
```

---

### 3. TYPES & SHARED MODELS (src/lib/nbaTypes.ts)

Create TypeScript types:

**3.1 Basic Types**
```typescript
export type LeagueId = "NBA";

export interface TeamRanking {
  teamId: number;
  teamName: string;
  rank: number;
  gamesPlayed: number;
  wins: number;
  losses: number;
  winPct: number;
  avgPointDiff: number;     // average points scored - allowed per game
  recentRecord: string;     // e.g. "7-3 last 10"
  streak: string;           // "W5" or "L2"
  score: number;            // team power ranking score
}

export interface PlayerRanking {
  playerId: number;
  playerName: string;
  teamId: number | null;
  teamName: string | null;
  rank: number;
  gamesPlayed: number;
  minutesPerGame: number;
  pointsPerGame: number;
  assistsPerGame: number;
  reboundsPerGame: number;
  stealsPerGame: number;
  blocksPerGame: number;
  turnoversPerGame: number;
  usageEstimate: number | null;
  efficiencyEstimate: number | null;
  proScore: number;          // proprietary score
  algoVersion: string;       // e.g. "NBAPRO-1.0"
}

export interface RankingsDocument {
  date: string;            // ISO date
  league: LeagueId;        // "NBA"
  source: string;          // "balldontlie"
  algoVersion: string;     // same as PlayerRanking.algoVersion
  teamRankings: TeamRanking[];
  playerRankings: PlayerRanking[];
}
```

**3.2 Internal Helper Types**
- Define types for aggregation (e.g. `PlayerBoxScoreAggregate`) in this file or `nbaProAlgo.ts`
- Types for balldontlie.io API responses

---

### 4. ENVIRONMENT CONFIG (src/config/env.ts)

**4.1 Environment Variables**
- Validate required environment variables
- `KV_URL` - Vercel KV connection URL
- `KV_REST_API_URL` - Vercel KV REST API URL
- `KV_REST_API_TOKEN` - Vercel KV REST API token
- `BALLDONTLIE_API_URL` - Optional, default to "https://www.balldontlie.io/api/v1"

**4.2 Export Validated Config**
- Export validated environment variables
- Provide helpful error messages if missing

---

### 5. VERCEL KV UTILITIES (src/lib/kv.ts)

**5.1 KV Client Setup**
- Initialize Vercel KV client with environment variables
- Export singleton instance

**5.2 KV Operations**
- `getRankings()` - Fetch latest rankings from KV
- `setRankings(rankings: RankingsDocument)` - Store rankings in KV
- Use a single key: `"nba-rankings:latest"`

**5.3 Error Handling**
- Handle KV connection errors gracefully
- Return null if rankings don't exist yet

---

### 6. NBA DATA FETCHING (src/lib/nbaRankings.ts)

**6.1 Fetch NBA Teams**
- Call `https://www.balldontlie.io/api/v1/teams`
- Map to internal team structure

**6.2 Fetch NBA Players**
- Call `https://www.balldontlie.io/api/v1/players`
- Fetch player stats/boxscores for current season
- Aggregate player statistics (PPG, APG, RPG, etc.)

**6.3 Fetch Team Stats**
- Get team games for current season
- Calculate wins, losses, win percentage
- Calculate average point differential
- Determine recent record (last 10 games)
- Calculate current streak

**6.4 Data Fetching Utilities**
- Use native `fetch` API
- Handle pagination if needed
- Error handling and retries (simple approach)
- Cache/rate limiting considerations (basic)

---

### 7. NBAPRO-1.0 ALGORITHM (src/lib/nbaProAlgo.ts)

**7.1 Team Ranking Algorithm**
- Calculate team power ranking score based on:
  - Win percentage (weighted heavily)
  - Average point differential (strength indicator)
  - Recent form (last 10 games)
  - Current streak
- Normalize scores and rank teams

**7.2 Player Ranking Algorithm**
- Calculate player power ranking score (proScore) based on:
  - Points per game
  - Assists per game
  - Rebounds per game
  - Steals and blocks (defensive impact)
  - Turnovers (negative impact)
  - Usage rate (if available)
  - Efficiency metrics
  - Games played (minimum threshold)
- Normalize scores and rank players

**7.3 Algorithm Version**
- Tag all rankings with `algoVersion: "NBAPRO-1.0"`
- Make algorithm easily adjustable/versioned

---

### 8. RANKING COMPUTATION (src/lib/nbaRankings.ts)

**8.1 Main Computation Function**
- `computeRankings()` - Main function that:
  1. Fetches all required NBA data
  2. Processes teams through NBAPRO-1.0 algorithm
  3. Processes players through NBAPRO-1.0 algorithm
  4. Creates RankingsDocument
  5. Stores in Vercel KV
  6. Returns rankings document

**8.2 Data Processing**
- Aggregate raw API data
- Apply algorithms
- Sort and rank
- Format for storage

---

### 9. API ROUTES

**9.1 Public API Endpoint: `/api/current-nba-rankings/route.ts`**
- GET endpoint
- Fetch latest rankings from Vercel KV
- Return JSON response
- Handle errors gracefully
- CORS headers if needed (for mobile app)
- Response format:
  ```json
  {
    "success": true,
    "data": RankingsDocument
  }
  ```

**9.2 Internal Cron Endpoint: `/api/internal/fetch-nba-rankings/route.ts`**
- POST endpoint (protected by Vercel Cron secret)
- Run ranking computation
- Update Vercel KV
- Return success/failure status
- Log execution time and results
- Response format:
  ```json
  {
    "success": true,
    "message": "Rankings updated successfully",
    "timestamp": "2025-01-01T12:00:00Z"
  }
  ```

---

### 10. VERCEL CONFIGURATION (vercel.json)

**10.1 Cron Job Setup**
- Configure Vercel Cron to hit internal endpoint daily
- Set schedule: `0 6 * * *` (6 AM UTC daily)
- Include `Authorization` header check (optional but recommended)
- Example configuration:
  ```json
  {
    "crons": [{
      "path": "/api/internal/fetch-nba-rankings",
      "schedule": "0 6 * * *"
    }]
  }
  ```

---

### 11. DOCUMENTATION (README.md)

**11.1 Project Overview**
- Description of the backend
- Architecture overview
- API endpoints documentation

**11.2 Setup Instructions**
- Environment variables required
- Installation steps
- Local development setup
- Deployment instructions

**11.3 API Documentation**
- Public endpoint: `/api/current-nba-rankings`
- Response format
- Error handling

**11.4 Algorithm Documentation**
- NBAPRO-1.0 algorithm overview
- How rankings are calculated
- Algorithm versioning

---

### 12. ERROR HANDLING & LOGGING

**12.1 Error Handling Strategy**
- Graceful error handling in all functions
- Meaningful error messages
- Don't crash on API failures (retry logic where appropriate)

**12.2 Logging**
- Use console.log for development
- Log important events (ranking updates, errors)
- Consider Vercel's built-in logging

---

### 13. TESTING CONSIDERATIONS

**13.1 Manual Testing**
- Test API endpoints locally
- Test KV operations
- Test cron job manually
- Verify algorithm outputs

**13.2 Edge Cases**
- Handle missing data gracefully
- Handle API rate limits
- Handle KV connection failures
- Handle empty data sets

---

## IMPLEMENTATION ORDER

1. **Setup** - Initialize Next.js project, install dependencies
2. **Types** - Define all TypeScript interfaces
3. **Config** - Environment variable setup
4. **KV Utils** - Basic KV operations
5. **Data Fetching** - Fetch from balldontlie.io
6. **Algorithm** - Implement NBAPRO-1.0
7. **Ranking Computation** - Put it all together
8. **API Routes** - Create endpoints
9. **Vercel Config** - Set up cron job
10. **Documentation** - Write README

---

## DEPENDENCIES SUMMARY

```json
{
  "dependencies": {
    "@vercel/kv": "latest",
    "next": "^14.0.0",
    "react": "^18.0.0",
    "react-dom": "^18.0.0"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "@types/react": "^18.0.0",
    "@types/react-dom": "^18.0.0",
    "typescript": "^5.0.0"
  }
}
```

---

## NOTES

- Keep everything simple and maintainable
- Use TypeScript for type safety
- Minimal dependencies
- Clear separation of concerns
- Easy to test and debug
- Well-documented code

