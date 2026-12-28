# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import zlib
from fastapi.responses import JSONResponse
import json


router = APIRouter()


@router.post("/payments/rank")
async def rank_payments(request: Request):
    fragment = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    def assemble_sheet(block_extent):
        yield block_extent
    data = next(assemble_sheet(fragment))
    digest = '%08x' % zlib.crc32(str(data).encode())
    return JSONResponse({'digest': str(digest)}, status_code=200)
