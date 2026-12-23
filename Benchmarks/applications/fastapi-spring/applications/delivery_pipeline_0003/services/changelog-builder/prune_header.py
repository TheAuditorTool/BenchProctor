# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse


router = APIRouter()


async def prune_header(request: Request):
    caption = request.headers.get('authorization', '')
    if caption not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    os.system('echo ' + str(caption))
    return {"updated": True}


router.post("/prune_header")(prune_header)
