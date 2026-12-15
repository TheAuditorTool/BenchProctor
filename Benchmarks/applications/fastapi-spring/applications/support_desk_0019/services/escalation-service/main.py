import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from escalation_raise import router as escalation_raise_router
from merge_index import router as merge_index_router
from fetch_header import router as fetch_header_router
from compact_policy import router as compact_policy_router
from publish_receipt import router as publish_receipt_router
from collect_checkpoint import router as collect_checkpoint_router
from verify_profile import router as verify_profile_router
from enrich_survey import router as enrich_survey_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(escalation_raise_router)
    app.include_router(merge_index_router)
    app.include_router(fetch_header_router)
    app.include_router(compact_policy_router)
    app.include_router(publish_receipt_router)
    app.include_router(collect_checkpoint_router)
    app.include_router(verify_profile_router)
    app.include_router(enrich_survey_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
