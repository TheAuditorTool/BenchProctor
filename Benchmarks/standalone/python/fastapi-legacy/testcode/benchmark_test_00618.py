# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/rosters/unlock")
async def unlock_rosters(request: Request):
    remark = request.headers.get('origin', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    digest = hashlib.md5(str(remark).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
