import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from changelog_build import router as changelog_build_router
from fetch_receipt import router as fetch_receipt_router
from prune_record import router as prune_record_router
from prune_header import router as prune_header_router
from normalize_policy import router as normalize_policy_router
from enrich_canary import router as enrich_canary_router
from normalize_snapshot import router as normalize_snapshot_router
from format_release import router as format_release_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (changelog_build_router, fetch_receipt_router, prune_record_router, prune_header_router, normalize_policy_router, enrich_canary_router, normalize_snapshot_router, format_release_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
