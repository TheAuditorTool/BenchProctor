# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/reconcile_window")
async def reconcile_window(request: Request):
    footnote = (await request.form()).get('field', '')
    parts = []
    for token in str(footnote).split(','):
        parts.append(token.strip())
    bulletin = ','.join(parts)
    if bulletin not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    paragraph = bulletin
    subprocess.Popen('echo ' + str(paragraph), shell=True).wait()
    return {"updated": True}
