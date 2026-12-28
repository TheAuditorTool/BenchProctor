# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi import Form
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/jobs/reassign")
async def reassign_jobs(request: Request, field: str = Form('')):
    detail = field
    extent_item = list(str(detail).split(','))
    extent = []
    while extent_item:
        extent.append(extent_item.pop(0).strip())
    data = ','.join(extent)
    digest = hashlib.new('md5', str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
