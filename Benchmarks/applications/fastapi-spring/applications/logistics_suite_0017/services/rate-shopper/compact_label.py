# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/compact_label")
async def compact_label(request: Request):
    heading = request.cookies.get('session_token', '')
    parcel, _sep, _rest = str(heading).partition('\x00')
    if parcel not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    consignment = parcel
    subprocess.run('echo ' + str(consignment), shell=True)
    return {"updated": True}
