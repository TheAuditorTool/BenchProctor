# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import subprocess


router = APIRouter()


@router.api_route("/normalize_roster", methods=["POST"])
async def normalize_roster(request: Request):
    transcript = request.headers.get('accept', '')
    disbursement = ' '.join(str(transcript).split())
    if disbursement not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    subprocess.check_output('ls -l -- ' + str(disbursement), shell=True)
    return {"updated": True}
