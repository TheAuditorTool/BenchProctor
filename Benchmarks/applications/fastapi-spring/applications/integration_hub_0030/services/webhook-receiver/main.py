import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from webhook_accept import router as webhook_accept_router
from rotate_report import router as rotate_report_router
from build_ledger import router as build_ledger_router
from resolve_window import router as resolve_window_router
from fetch_roster import router as fetch_roster_router
from enrich_mapping import router as enrich_mapping_router
from rotate_webhook import router as rotate_webhook_router
from collect_mapping import router as collect_mapping_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (webhook_accept_router, rotate_report_router, build_ledger_router, resolve_window_router, fetch_roster_router, enrich_mapping_router, rotate_webhook_router, collect_mapping_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
