import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from address_validate import router as address_validate_router
from load_ledger import router as load_ledger_router
from fetch_shipment import router as fetch_shipment_router
from rotate_profile import router as rotate_profile_router
from verify_carrier import router as verify_carrier_router
from prune_config import router as prune_config_router
from merge_window import router as merge_window_router
from normalize_window import router as normalize_window_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(address_validate_router)
app.include_router(load_ledger_router)
app.include_router(fetch_shipment_router)
app.include_router(rotate_profile_router)
app.include_router(verify_carrier_router)
app.include_router(prune_config_router)
app.include_router(merge_window_router)
app.include_router(normalize_window_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
