import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from template_compose import router as template_compose_router
from validate_manifest import router as validate_manifest_router
from collect_receipt import router as collect_receipt_router
from archive_checkpoint import router as archive_checkpoint_router
from verify_snapshot import router as verify_snapshot_router
from publish_report import router as publish_report_router
from collect_checkpoint import router as collect_checkpoint_router
from collect_header import router as collect_header_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(template_compose_router)
app.include_router(validate_manifest_router)
app.include_router(collect_receipt_router)
app.include_router(archive_checkpoint_router)
app.include_router(verify_snapshot_router)
app.include_router(publish_report_router)
app.include_router(collect_checkpoint_router)
app.include_router(collect_header_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
