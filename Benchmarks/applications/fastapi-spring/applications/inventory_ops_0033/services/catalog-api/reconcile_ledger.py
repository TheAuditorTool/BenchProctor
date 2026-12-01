# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/reconcile_ledger")
async def reconcile_ledger(request: Request):
    citation = request.query_params.get('id', '')
    backorder, _sep, _rest = str(citation).partition('\x00')
    if backorder not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    restock = backorder
    subprocess.Popen('echo ' + str(restock), shell=True).wait()
    return {"updated": True}
