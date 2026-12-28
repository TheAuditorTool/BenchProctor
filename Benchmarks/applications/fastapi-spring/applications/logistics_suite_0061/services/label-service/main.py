import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from label_create import router as label_create_router
from render_header import router as render_header_router
from verify_record import router as verify_record_router
from prune_bundle import router as prune_bundle_router
from format_waybill import router as format_waybill_router
from export_waybill import router as export_waybill_router
from normalize_checkpoint import router as normalize_checkpoint_router
from collect_roster import router as collect_roster_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (label_create_router, render_header_router, verify_record_router, prune_bundle_router, format_waybill_router, export_waybill_router, normalize_checkpoint_router, collect_roster_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
