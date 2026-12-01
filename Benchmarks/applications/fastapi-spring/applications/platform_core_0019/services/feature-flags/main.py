import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from flag_evaluate import router as flag_evaluate_router
from fetch_bundle import router as fetch_bundle_router
from resolve_flag import router as resolve_flag_router
from reconcile_roster import router as reconcile_roster_router
from rotate_window import router as rotate_window_router
from normalize_ledger import router as normalize_ledger_router
from resolve_roster import router as resolve_roster_router
from prune_manifest import router as prune_manifest_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(flag_evaluate_router)
app.include_router(fetch_bundle_router)
app.include_router(resolve_flag_router)
app.include_router(reconcile_roster_router)
app.include_router(rotate_window_router)
app.include_router(normalize_ledger_router)
app.include_router(resolve_roster_router)
app.include_router(prune_manifest_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
