import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from canary_promote import router as canary_promote_router
from render_config import router as render_config_router
from annotate_receipt import router as annotate_receipt_router
from summarize_canary import router as summarize_canary_router
from reconcile_ledger import router as reconcile_ledger_router
from render_schedule import router as render_schedule_router
from reconcile_policy import router as reconcile_policy_router
from archive_bundle import router as archive_bundle_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(canary_promote_router)
app.include_router(render_config_router)
app.include_router(annotate_receipt_router)
app.include_router(summarize_canary_router)
app.include_router(reconcile_ledger_router)
app.include_router(render_schedule_router)
app.include_router(reconcile_policy_router)
app.include_router(archive_bundle_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
