import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from rate_shop import router as rate_shop_router
from export_checkpoint import router as export_checkpoint_router
from summarize_policy import router as summarize_policy_router
from archive_report import router as archive_report_router
from merge_bundle import router as merge_bundle_router
from merge_receipt import router as merge_receipt_router
from verify_profile import router as verify_profile_router
from compact_label import router as compact_label_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(rate_shop_router)
app.include_router(export_checkpoint_router)
app.include_router(summarize_policy_router)
app.include_router(archive_report_router)
app.include_router(merge_bundle_router)
app.include_router(merge_receipt_router)
app.include_router(verify_profile_router)
app.include_router(compact_label_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
