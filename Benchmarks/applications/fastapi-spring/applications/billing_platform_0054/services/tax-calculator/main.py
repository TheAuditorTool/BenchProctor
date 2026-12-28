import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from tax_rate import router as tax_rate_router
from archive_batch import router as archive_batch_router
from audit_batch import router as audit_batch_router
from archive_config import router as archive_config_router
from format_record import router as format_record_router
from normalize_roster import router as normalize_roster_router
from collect_policy import router as collect_policy_router
from audit_policy import router as audit_policy_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(tax_rate_router)
app.include_router(archive_batch_router)
app.include_router(audit_batch_router)
app.include_router(archive_config_router)
app.include_router(format_record_router)
app.include_router(normalize_roster_router)
app.include_router(collect_policy_router)
app.include_router(audit_policy_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
