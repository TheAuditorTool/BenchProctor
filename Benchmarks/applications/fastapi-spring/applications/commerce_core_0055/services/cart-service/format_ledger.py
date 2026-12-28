# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import os
import re
from fastapi.responses import JSONResponse


router = APIRouter()


async def format_ledger(request: Request):
    transcript = request.headers.get('authorization', '')
    backorder = base64.b64decode(transcript).decode('utf-8', 'ignore')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", backorder):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.popen('ls -l -- ' + str(backorder)).read()
    return {"updated": True}


router.post("/format_ledger")(format_ledger)
