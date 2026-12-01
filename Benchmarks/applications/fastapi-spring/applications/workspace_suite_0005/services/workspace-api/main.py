import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from workspace_open import router as workspace_open_router
from rotate_threshold import router as rotate_threshold_router
from audit_receipt import router as audit_receipt_router
from fetch_digest import router as fetch_digest_router
from archive_digest import router as archive_digest_router
from rotate_bundle import router as rotate_bundle_router
from verify_comment import router as verify_comment_router
from reconcile_threshold import router as reconcile_threshold_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(workspace_open_router)
app.include_router(rotate_threshold_router)
app.include_router(audit_receipt_router)
app.include_router(fetch_digest_router)
app.include_router(archive_digest_router)
app.include_router(rotate_bundle_router)
app.include_router(verify_comment_router)
app.include_router(reconcile_threshold_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
