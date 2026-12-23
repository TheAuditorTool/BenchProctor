import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from knowledge_search import router as knowledge_search_router
from compact_index import router as compact_index_router
from render_ticket import router as render_ticket_router
from publish_header import router as publish_header_router
from archive_window import router as archive_window_router
from resolve_checkpoint import router as resolve_checkpoint_router
from verify_digest import router as verify_digest_router
from merge_checkpoint import router as merge_checkpoint_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(knowledge_search_router)
app.include_router(compact_index_router)
app.include_router(render_ticket_router)
app.include_router(publish_header_router)
app.include_router(archive_window_router)
app.include_router(resolve_checkpoint_router)
app.include_router(verify_digest_router)
app.include_router(merge_checkpoint_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
