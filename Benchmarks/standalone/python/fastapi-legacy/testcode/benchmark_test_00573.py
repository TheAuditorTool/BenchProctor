# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/rewards/extend")
async def extend_rewards(request: Request):
    origin_value = request.headers.get('origin', '')
    origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
    data = ' '.join(str(origin_value).split())
    digest = hashlib.new('sha256', str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
