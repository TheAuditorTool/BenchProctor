# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/merge_roster/{id:path}")
async def merge_roster(request: Request, id: str):
    notice = request.path_params.get('id', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    gauge = '{}'.format(notice)
    if gauge not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    cohort = gauge
    subprocess.run('echo ' + str(cohort), shell=True)
    return {"updated": True}
