import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from search_index import router as search_index_router
from rotate_summary import router as rotate_summary_router
from enrich_checkpoint import router as enrich_checkpoint_router
from summarize_conversion import router as summarize_conversion_router
from prune_profile import router as prune_profile_router
from annotate_manifest import router as annotate_manifest_router
from collect_config import router as collect_config_router
from archive_roster import router as archive_roster_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(search_index_router)
app.include_router(rotate_summary_router)
app.include_router(enrich_checkpoint_router)
app.include_router(summarize_conversion_router)
app.include_router(prune_profile_router)
app.include_router(annotate_manifest_router)
app.include_router(collect_config_router)
app.include_router(archive_roster_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
