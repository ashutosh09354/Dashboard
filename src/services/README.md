# services/

Axios instance + API modules. Backend team will plug in real endpoints here;
UI components should never call axios directly.

Planned:
- `api.js` — configured Axios instance (base URL, interceptors, auth token)
- `authService.js`, `dashboardService.js`, `transactionService.js`, ...
