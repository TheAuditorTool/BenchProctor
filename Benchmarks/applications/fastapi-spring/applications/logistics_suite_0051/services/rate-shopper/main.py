import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from rate_shop import router as rate_shop_router
from load_snapshot import router as load_snapshot_router
from reconcile_profile import router as reconcile_profile_router
from summarize_digest import router as summarize_digest_router
from resolve_roster import router as resolve_roster_router
from archive_manifest import router as archive_manifest_router
from enrich_window import router as enrich_window_router
from annotate_index import router as annotate_index_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(rate_shop_router)
app.include_router(load_snapshot_router)
app.include_router(reconcile_profile_router)
app.include_router(summarize_digest_router)
app.include_router(resolve_roster_router)
app.include_router(archive_manifest_router)
app.include_router(enrich_window_router)
app.include_router(annotate_index_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
