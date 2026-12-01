import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from service_register import router as service_register_router
from enrich_config import router as enrich_config_router
from audit_schedule import router as audit_schedule_router
from archive_flag import router as archive_flag_router
from verify_profile import router as verify_profile_router
from validate_batch import router as validate_batch_router
from resolve_snapshot import router as resolve_snapshot_router
from prune_header import router as prune_header_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(service_register_router)
app.include_router(enrich_config_router)
app.include_router(audit_schedule_router)
app.include_router(archive_flag_router)
app.include_router(verify_profile_router)
app.include_router(validate_batch_router)
app.include_router(resolve_snapshot_router)
app.include_router(prune_header_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
