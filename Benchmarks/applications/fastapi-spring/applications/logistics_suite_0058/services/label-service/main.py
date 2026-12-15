import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from label_create import router as label_create_router
from summarize_report import router as summarize_report_router
from compact_carrier import router as compact_carrier_router
from publish_schedule import router as publish_schedule_router
from audit_shipment import router as audit_shipment_router
from enrich_config import router as enrich_config_router
from format_schedule import router as format_schedule_router
from export_carrier import router as export_carrier_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (label_create_router, summarize_report_router, compact_carrier_router, publish_schedule_router, audit_shipment_router, enrich_config_router, format_schedule_router, export_carrier_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
