import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from attachment_store import router as attachment_store_router
from audit_snapshot import router as audit_snapshot_router
from audit_macro import router as audit_macro_router
from rotate_schedule import router as rotate_schedule_router
from build_header import router as build_header_router
from publish_batch import router as publish_batch_router
from normalize_ledger import router as normalize_ledger_router
from rotate_macro import router as rotate_macro_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(attachment_store_router)
app.include_router(audit_snapshot_router)
app.include_router(audit_macro_router)
app.include_router(rotate_schedule_router)
app.include_router(build_header_router)
app.include_router(publish_batch_router)
app.include_router(normalize_ledger_router)
app.include_router(rotate_macro_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
