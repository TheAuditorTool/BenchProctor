# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import subprocess


router = APIRouter()


@router.post("/load_window")
async def load_window(request: Request):
    synopsis = request.cookies.get('session_token', '')
    summary = base64.b64decode(synopsis).decode('utf-8', 'ignore')
    subprocess.run('echo ' + str(summary), shell=True)
    return {"updated": True}
