import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from carrier_dispatch import router as carrier_dispatch_router
from resolve_record import router as resolve_record_router
from render_index import router as render_index_router
from rotate_schedule import router as rotate_schedule_router
from reconcile_bundle import router as reconcile_bundle_router
from format_digest import router as format_digest_router
from collect_header import router as collect_header_router
from summarize_bundle import router as summarize_bundle_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (carrier_dispatch_router, resolve_record_router, render_index_router, rotate_schedule_router, reconcile_bundle_router, format_digest_router, collect_header_router, summarize_bundle_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
