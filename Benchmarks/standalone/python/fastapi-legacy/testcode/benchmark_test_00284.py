# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import subprocess


router = APIRouter()


async def plan_loans(request: Request):
    remark = request.headers.get('user-agent', '')
    data = ' '.join(str(remark).split())
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return {"updated": True}


router.add_api_route("/loans/plan", plan_loans, methods=["POST"])
