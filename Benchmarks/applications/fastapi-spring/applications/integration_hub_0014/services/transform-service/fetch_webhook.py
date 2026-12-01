# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/fetch_webhook")
async def fetch_webhook(request: Request):
    excerpt = request.headers.get('referer', '')
    handshake = ' '.join(str(excerpt).split())
    if handshake not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    wording = handshake
    subprocess.Popen('echo ' + str(wording), shell=True).wait()
    return {"updated": True}
