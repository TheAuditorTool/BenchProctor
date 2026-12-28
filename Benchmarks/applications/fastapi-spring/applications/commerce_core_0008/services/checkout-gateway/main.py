import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from checkout_session import router as checkout_session_router
from reconcile_threshold import router as reconcile_threshold_router
from validate_digest import router as validate_digest_router
from normalize_cart import router as normalize_cart_router
from compact_schedule import router as compact_schedule_router
from enrich_policy import router as enrich_policy_router
from normalize_record import router as normalize_record_router
from collect_roster import router as collect_roster_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(checkout_session_router)
app.include_router(reconcile_threshold_router)
app.include_router(validate_digest_router)
app.include_router(normalize_cart_router)
app.include_router(compact_schedule_router)
app.include_router(enrich_policy_router)
app.include_router(normalize_record_router)
app.include_router(collect_roster_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
