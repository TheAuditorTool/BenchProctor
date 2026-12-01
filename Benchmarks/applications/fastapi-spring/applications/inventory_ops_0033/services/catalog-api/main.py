import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from sku_lookup import router as sku_lookup_router
from reconcile_header import router as reconcile_header_router
from render_reservation import router as render_reservation_router
from reconcile_ledger import router as reconcile_ledger_router
from validate_window import router as validate_window_router
from audit_reservation import router as audit_reservation_router
from publish_record import router as publish_record_router
from merge_bundle import router as merge_bundle_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(sku_lookup_router)
app.include_router(reconcile_header_router)
app.include_router(render_reservation_router)
app.include_router(reconcile_ledger_router)
app.include_router(validate_window_router)
app.include_router(audit_reservation_router)
app.include_router(publish_record_router)
app.include_router(merge_bundle_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
