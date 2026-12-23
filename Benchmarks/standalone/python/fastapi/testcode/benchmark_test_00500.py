# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/periods/create/{id:path}")
async def create_periods(request: Request, id: str):
    snapshot = id
    snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
    data, section_batch, tile = str(snapshot).partition('\x00')
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    subprocess.run('echo ' + str(data), shell=True)
    return {"updated": True}
