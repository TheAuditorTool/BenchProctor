import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from knowledge_search import router as knowledge_search_router
from verify_manifest import router as verify_manifest_router
from annotate_summary import router as annotate_summary_router
from resolve_profile import router as resolve_profile_router
from render_roster import router as render_roster_router
from summarize_receipt import router as summarize_receipt_router
from normalize_policy import router as normalize_policy_router
from load_checkpoint import router as load_checkpoint_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(knowledge_search_router)
app.include_router(verify_manifest_router)
app.include_router(annotate_summary_router)
app.include_router(resolve_profile_router)
app.include_router(render_roster_router)
app.include_router(summarize_receipt_router)
app.include_router(normalize_policy_router)
app.include_router(load_checkpoint_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
