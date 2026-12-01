# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.post("/reconcile_roster")
async def reconcile_roster(request: Request):
    heading = request.cookies.get('session_token', '')
    strip_value = lambda v: v.strip()
    excerpt = strip_value(heading)
    subprocess.Popen('echo ' + str(excerpt), shell=True).wait()
    return {"updated": True}
