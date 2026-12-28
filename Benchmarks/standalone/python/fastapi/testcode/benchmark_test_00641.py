# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/cancel")
async def cancel_guests(request: Request):
    row = request.query_params.get('id', '')
    def condense_block(row_block):
        return row_block.strip()
    data = condense_block(row)
    digest = hashlib.sha1(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
