import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from signature_verify import router as signature_verify_router
from load_batch import router as load_batch_router
from export_receipt import router as export_receipt_router
from enrich_webhook import router as enrich_webhook_router
from collect_schedule import router as collect_schedule_router
from summarize_partner import router as summarize_partner_router
from audit_checkpoint import router as audit_checkpoint_router
from build_profile import router as build_profile_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(signature_verify_router)
app.include_router(load_batch_router)
app.include_router(export_receipt_router)
app.include_router(enrich_webhook_router)
app.include_router(collect_schedule_router)
app.include_router(summarize_partner_router)
app.include_router(audit_checkpoint_router)
app.include_router(build_profile_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
