# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
import subprocess


router = APIRouter()


@router.post("/collect_alert")
async def collect_alert(request: Request):
    headline = request.cookies.get('session_token', '')
    cohort = '%s' % str(headline)
    if not re.fullmatch("^(asc|desc|name|created)$", str(cohort)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    gauge = cohort
    subprocess.check_output('ls -l -- ' + str(gauge), shell=True)
    return {"updated": True}
