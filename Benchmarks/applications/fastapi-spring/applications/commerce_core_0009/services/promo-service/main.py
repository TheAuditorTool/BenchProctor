import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from promo_apply import router as promo_apply_router
from validate_ledger import router as validate_ledger_router
from validate_schedule import router as validate_schedule_router
from archive_policy import router as archive_policy_router
from load_schedule import router as load_schedule_router
from reconcile_config import router as reconcile_config_router
from summarize_index import router as summarize_index_router
from format_record import router as format_record_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(promo_apply_router)
app.include_router(validate_ledger_router)
app.include_router(validate_schedule_router)
app.include_router(archive_policy_router)
app.include_router(load_schedule_router)
app.include_router(reconcile_config_router)
app.include_router(summarize_index_router)
app.include_router(format_record_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
