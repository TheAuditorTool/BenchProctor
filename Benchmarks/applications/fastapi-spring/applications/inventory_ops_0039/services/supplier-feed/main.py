import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from supplier_feed import router as supplier_feed_router
from rotate_policy import router as rotate_policy_router
from format_supplier import router as format_supplier_router
from collect_supplier import router as collect_supplier_router
from export_record import router as export_record_router
from enrich_bundle import router as enrich_bundle_router
from collect_threshold import router as collect_threshold_router
from normalize_record import router as normalize_record_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (supplier_feed_router, rotate_policy_router, format_supplier_router, collect_supplier_router, export_record_router, enrich_bundle_router, collect_threshold_router, normalize_record_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
