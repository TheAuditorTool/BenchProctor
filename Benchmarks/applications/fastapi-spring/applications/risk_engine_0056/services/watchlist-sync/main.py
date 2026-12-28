import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from watchlist_sync import router as watchlist_sync_router
from fetch_policy import router as fetch_policy_router
from load_summary import router as load_summary_router
from enrich_header import router as enrich_header_router
from format_summary import router as format_summary_router
from compact_config import router as compact_config_router
from render_case import router as render_case_router
from archive_schedule import router as archive_schedule_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (watchlist_sync_router, fetch_policy_router, load_summary_router, enrich_header_router, format_summary_router, compact_config_router, render_case_router, archive_schedule_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
