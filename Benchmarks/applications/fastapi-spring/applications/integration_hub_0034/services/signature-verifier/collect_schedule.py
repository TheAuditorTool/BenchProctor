# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.post("/collect_schedule")
async def collect_schedule(request: Request):
    heading = request.headers.get('referer', '')
    handshake, _sep, _rest = str(heading).partition('\x00')
    subprocess.run(['echo', handshake], shell=False)
    return {"updated": True}
