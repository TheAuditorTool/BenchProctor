# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/courses/reserve")
async def reserve_courses(request: Request):
    remark = getattr((await request.form()).get('upload'), 'filename', '')
    pending = list(str(remark).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    digest = hashlib.new('blake2b', str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
