import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from order_lookup import router as order_lookup_router
from rotate_receipt import router as rotate_receipt_router
from audit_digest import router as audit_digest_router
from export_profile import router as export_profile_router
from annotate_promotion import router as annotate_promotion_router
from summarize_profile import router as summarize_profile_router
from merge_manifest import router as merge_manifest_router
from load_record import router as load_record_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(order_lookup_router)
app.include_router(rotate_receipt_router)
app.include_router(audit_digest_router)
app.include_router(export_profile_router)
app.include_router(annotate_promotion_router)
app.include_router(summarize_profile_router)
app.include_router(merge_manifest_router)
app.include_router(load_record_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
