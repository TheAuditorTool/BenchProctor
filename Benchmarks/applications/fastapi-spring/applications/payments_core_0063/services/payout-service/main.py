import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from payout_schedule import router as payout_schedule_router
from build_digest import router as build_digest_router
from verify_payout import router as verify_payout_router
from prune_record import router as prune_record_router
from audit_schedule import router as audit_schedule_router
from annotate_threshold import router as annotate_threshold_router
from reconcile_batch import router as reconcile_batch_router
from compact_roster import router as compact_roster_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (payout_schedule_router, build_digest_router, verify_payout_router, prune_record_router, audit_schedule_router, annotate_threshold_router, reconcile_batch_router, compact_roster_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
