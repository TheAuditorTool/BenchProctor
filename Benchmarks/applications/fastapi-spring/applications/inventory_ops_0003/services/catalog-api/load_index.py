# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import subprocess


router = APIRouter()


@router.post("/load_index")
async def load_index(request: Request):
    notice = (request.headers.getlist('x-tag') or [''])[0]
    strip_value = lambda v: v.strip()
    restock = strip_value(notice)
    if restock not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    backorder = restock
    subprocess.check_output('ls -l -- ' + str(backorder), shell=True)
    return {"updated": True}
