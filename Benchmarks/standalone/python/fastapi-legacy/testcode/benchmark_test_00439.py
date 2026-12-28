# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import zlib
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/merge")
async def merge_milestones(request: Request):
    item = request.headers.get('origin', '')
    item = create_model('_RequestModel', value=(str | None, None))(value=item).value
    if item:
        data = item
    else:
        data = ''
    digest = '%08x' % zlib.crc32(str(data).encode())
    return JSONResponse({'digest': str(digest)}, status_code=200)
