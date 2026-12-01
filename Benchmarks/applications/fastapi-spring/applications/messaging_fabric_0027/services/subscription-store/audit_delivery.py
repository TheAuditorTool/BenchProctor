# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/audit_delivery")
async def audit_delivery(request: Request):
    memo = (await request.body()).decode('utf-8')
    bulletin = ' '.join(str(memo).split())
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", bulletin):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    passage = bulletin
    os.system('echo ' + str(passage))
    return {"updated": True}
