# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import subprocess


router = APIRouter()


@router.api_route("/rotate_header", methods=["POST"])
async def rotate_header(request: Request):
    footnote = request.cookies.get('session_token', '')
    remittance = '%s' % (footnote,)
    if remittance not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    arrears = remittance
    subprocess.run(['sh'], input='ls -l -- ' + str(arrears), text=True, capture_output=True)
    return {"updated": True}
