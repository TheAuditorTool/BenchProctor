# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import json
from app_runtime import db


router = APIRouter()


@router.post("/publish_ledger")
async def publish_ledger(request: Request):
    subtitle = db.fetch_one('SELECT text FROM comments LIMIT 1')
    def normalize(value):
        return value.strip()
    remittance = normalize(subtitle)
    parsed = json.loads(remittance)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
