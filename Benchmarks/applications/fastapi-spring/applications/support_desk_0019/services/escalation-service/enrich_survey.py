# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import subprocess


router = APIRouter()


@router.api_route("/enrich_survey", methods=["POST"])
async def enrich_survey(request: Request):
    note = request.headers.get('user-agent', '')
    if note:
        grievance = note
    else:
        grievance = ''
    if grievance not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    inquiry = grievance
    subprocess.check_output('ls -l -- ' + str(inquiry), shell=True)
    return {"updated": True}
