# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.post("/reschedule")
async def reschedule_reviews(request: Request):
    panel = request.headers.get('user-agent', '')
    data = panel if panel else 'default'
    subprocess.run('echo ' + str(data), shell=True)
    return {"updated": True}
