# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


async def render_batch(request: Request):
    passage = request.cookies.get('session_token', '')
    if passage:
        grievance = passage
    else:
        grievance = ''
    subprocess.Popen('echo ' + str(grievance), shell=True).wait()
    return {"updated": True}


router.post("/render_batch")(render_batch)
