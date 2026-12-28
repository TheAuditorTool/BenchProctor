import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from editorial_review import router as editorial_review_router
from render_schedule import router as render_schedule_router
from enrich_bundle import router as enrich_bundle_router
from normalize_profile import router as normalize_profile_router
from publish_profile import router as publish_profile_router
from build_roster import router as build_roster_router
from load_receipt import router as load_receipt_router
from compact_window import router as compact_window_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(editorial_review_router)
app.include_router(render_schedule_router)
app.include_router(enrich_bundle_router)
app.include_router(normalize_profile_router)
app.include_router(publish_profile_router)
app.include_router(build_roster_router)
app.include_router(load_receipt_router)
app.include_router(compact_window_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
