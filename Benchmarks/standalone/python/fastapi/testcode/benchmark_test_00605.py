# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import sys


router = APIRouter()


@router.post("/activate")
async def activate_rosters(request: Request):
    segment = (await request.body()).decode('utf-8')
    data = str(segment).replace('\x00', '')
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return {"updated": True}
