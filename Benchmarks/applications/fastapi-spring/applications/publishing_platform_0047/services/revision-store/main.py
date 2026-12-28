import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from revision_save import router as revision_save_router
from annotate_syndication import router as annotate_syndication_router
from collect_roster import router as collect_roster_router
from fetch_receipt import router as fetch_receipt_router
from render_index import router as render_index_router
from render_taxonomy import router as render_taxonomy_router
from prune_record import router as prune_record_router
from audit_syndication import router as audit_syndication_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(revision_save_router)
    app.include_router(annotate_syndication_router)
    app.include_router(collect_roster_router)
    app.include_router(fetch_receipt_router)
    app.include_router(render_index_router)
    app.include_router(render_taxonomy_router)
    app.include_router(prune_record_router)
    app.include_router(audit_syndication_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
