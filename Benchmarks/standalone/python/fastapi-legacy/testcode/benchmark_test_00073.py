# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/create")
async def create_leads(request: Request):
    posting = getattr((await request.form()).get('upload'), 'filename', '')
    pending = list(str(posting).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    digest = hashlib.new('md5', str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
