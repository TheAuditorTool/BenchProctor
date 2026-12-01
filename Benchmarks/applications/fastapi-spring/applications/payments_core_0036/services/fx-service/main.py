import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from fx_convert import router as fx_convert_router
from format_config import router as format_config_router
from reconcile_payout import router as reconcile_payout_router
from format_policy import router as format_policy_router
from enrich_threshold import router as enrich_threshold_router
from reconcile_manifest import router as reconcile_manifest_router
from reconcile_window import router as reconcile_window_router
from summarize_threshold import router as summarize_threshold_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(fx_convert_router)
app.include_router(format_config_router)
app.include_router(reconcile_payout_router)
app.include_router(format_policy_router)
app.include_router(enrich_threshold_router)
app.include_router(reconcile_manifest_router)
app.include_router(reconcile_window_router)
app.include_router(summarize_threshold_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
