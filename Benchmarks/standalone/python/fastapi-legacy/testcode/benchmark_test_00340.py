# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/archive")
async def archive_pickups(request: Request):
    remark = (await request.form()).get('multipart_field', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    data = str(remark).replace('\x00', '')
    digest = hashlib.sha3_256(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
