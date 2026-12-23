# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import subprocess
from pydantic import create_model


router = APIRouter()


@router.post("/publish_record")
async def publish_record(request: Request):
    synopsis = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    if synopsis not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    subprocess.check_output('ls -l -- ' + str(synopsis), shell=True)
    return {"updated": True}
