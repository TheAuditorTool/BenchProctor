import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from label_create import router as label_create_router
from archive_manifest import router as archive_manifest_router
from annotate_waybill import router as annotate_waybill_router
from prune_bundle import router as prune_bundle_router
from audit_shipment import router as audit_shipment_router
from export_digest import router as export_digest_router
from export_window import router as export_window_router
from rotate_waybill import router as rotate_waybill_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(label_create_router)
app.include_router(archive_manifest_router)
app.include_router(annotate_waybill_router)
app.include_router(prune_bundle_router)
app.include_router(audit_shipment_router)
app.include_router(export_digest_router)
app.include_router(export_window_router)
app.include_router(rotate_waybill_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
