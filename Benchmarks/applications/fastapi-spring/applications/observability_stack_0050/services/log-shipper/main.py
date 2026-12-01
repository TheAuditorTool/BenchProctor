import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from log_ship import router as log_ship_router
from prune_roster import router as prune_roster_router
from collect_window import router as collect_window_router
from reconcile_threshold import router as reconcile_threshold_router
from audit_checkpoint import router as audit_checkpoint_router
from annotate_manifest import router as annotate_manifest_router
from reconcile_record import router as reconcile_record_router
from enrich_receipt import router as enrich_receipt_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(log_ship_router)
app.include_router(prune_roster_router)
app.include_router(collect_window_router)
app.include_router(reconcile_threshold_router)
app.include_router(audit_checkpoint_router)
app.include_router(annotate_manifest_router)
app.include_router(reconcile_record_router)
app.include_router(enrich_receipt_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
