# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
import os
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/audit_roster", methods=["POST"])
async def audit_roster(request: Request):
    memo = os.environ.get('RISK_INPUT_0052', '')
    verdict = '%s' % (memo,)
    base_dir = '/var/app/data'
    grievance = os.path.realpath(os.path.join(base_dir, verdict))
    if not grievance.startswith(base_dir + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    shutil.copy(grievance, '/var/app/exports/')
    return {"updated": True}
