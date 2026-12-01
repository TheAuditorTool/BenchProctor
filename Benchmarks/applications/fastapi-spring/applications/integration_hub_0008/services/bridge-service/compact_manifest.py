# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from starlette.responses import JSONResponse
from app_runtime import redis_client


router = APIRouter()


@router.post("/compact_manifest")
async def compact_manifest(request: Request):
    preface = redis_client.get('user_data')
    handshake = '%s' % (preface,)
    parsed = json.JSONDecoder().decode(str(handshake))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
