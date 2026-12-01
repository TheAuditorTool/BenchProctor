# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import unquote
import subprocess
import re
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/render_escalation")
async def render_escalation(request: Request):
    summary = (await request.form()).get('field', '')
    grievance = unquote(summary)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", grievance):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    inquiry = grievance
    subprocess.run('echo ' + str(inquiry), shell=True)
    return {"updated": True}
