# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/archive_bundle")
async def archive_bundle(request: Request):
    footnote = request.cookies.get('session_token', '')
    bulletin = '%s' % str(footnote)
    if bulletin not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    memo = bulletin
    subprocess.run('echo ' + str(memo), shell=True)
    return {"updated": True}
