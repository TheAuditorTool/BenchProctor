# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/publish_caption")
async def publish_caption(request: Request):
    quotation = request.query_params.get('id', '')
    montage = bytes.fromhex(quotation).decode('utf-8', 'ignore')
    if montage not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    rendition = montage
    os.system('echo ' + str(rendition))
    return {"updated": True}
