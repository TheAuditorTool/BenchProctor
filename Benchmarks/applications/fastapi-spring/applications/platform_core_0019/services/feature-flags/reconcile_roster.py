# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/reconcile_roster")
async def reconcile_roster(request: Request):
    passage = (await request.body()).decode('utf-8')
    if passage not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    handshake = passage
    os.system('echo ' + str(handshake))
    return {"updated": True}
