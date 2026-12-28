# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
import json


router = APIRouter()


@router.post("/reservations/detail")
async def detail_reservations(request: Request):
    subject_slip = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    data = str(subject_slip)[:1048576]
    digest = hashlib.sha1(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
