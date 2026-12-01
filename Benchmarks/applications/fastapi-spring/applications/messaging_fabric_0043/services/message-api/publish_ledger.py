# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import re
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/publish_ledger")
async def publish_ledger(request: Request):
    caption = (await request.json()).get('payload', '')
    bulletin = caption if caption else 'default'
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", bulletin):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    note = bulletin
    subprocess.Popen('echo ' + str(note), shell=True).wait()
    return {"updated": True}
