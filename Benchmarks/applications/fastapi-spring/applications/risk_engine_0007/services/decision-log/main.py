import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from decision_record import router as decision_record_router
from annotate_case import router as annotate_case_router
from verify_batch import router as verify_batch_router
from render_schedule import router as render_schedule_router
from normalize_decision import router as normalize_decision_router
from enrich_threshold import router as enrich_threshold_router
from publish_batch import router as publish_batch_router
from prune_record import router as prune_record_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(decision_record_router)
    app.include_router(annotate_case_router)
    app.include_router(verify_batch_router)
    app.include_router(render_schedule_router)
    app.include_router(normalize_decision_router)
    app.include_router(enrich_threshold_router)
    app.include_router(publish_batch_router)
    app.include_router(prune_record_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
