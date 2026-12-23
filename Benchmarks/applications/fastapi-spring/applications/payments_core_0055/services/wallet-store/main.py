import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from wallet_credit import router as wallet_credit_router
from merge_dispute import router as merge_dispute_router
from fetch_payout import router as fetch_payout_router
from publish_checkpoint import router as publish_checkpoint_router
from normalize_manifest import router as normalize_manifest_router
from merge_payout import router as merge_payout_router
from render_digest import router as render_digest_router
from reconcile_threshold import router as reconcile_threshold_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(wallet_credit_router)
app.include_router(merge_dispute_router)
app.include_router(fetch_payout_router)
app.include_router(publish_checkpoint_router)
app.include_router(normalize_manifest_router)
app.include_router(merge_payout_router)
app.include_router(render_digest_router)
app.include_router(reconcile_threshold_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
