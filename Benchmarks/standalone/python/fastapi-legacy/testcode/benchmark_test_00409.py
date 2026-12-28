# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/grants/cancel")
async def cancel_grants(request: Request):
    content = (request.headers.getlist('x-tag') or [''])[0]
    pending = list(str(content).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    digest = hashlib.new('sha3_256', str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
