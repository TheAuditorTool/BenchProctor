import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from allocation_solve import router as allocation_solve_router
from render_stock import router as render_stock_router
from publish_snapshot import router as publish_snapshot_router
from normalize_receipt import router as normalize_receipt_router
from verify_record import router as verify_record_router
from export_record import router as export_record_router
from fetch_roster import router as fetch_roster_router
from enrich_allocation import router as enrich_allocation_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(allocation_solve_router)
    app.include_router(render_stock_router)
    app.include_router(publish_snapshot_router)
    app.include_router(normalize_receipt_router)
    app.include_router(verify_record_router)
    app.include_router(export_record_router)
    app.include_router(fetch_roster_router)
    app.include_router(enrich_allocation_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
