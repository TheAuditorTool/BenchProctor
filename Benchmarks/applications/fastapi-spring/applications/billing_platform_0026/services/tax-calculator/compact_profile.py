# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.post("/compact_profile")
async def compact_profile(request: Request):
    subtitle = (await request.form()).get('field', '')
    parts = str(subtitle).split(',')
    remittance = ' '.join(parts)
    subprocess.Popen('echo ' + str(remittance), shell=True).wait()
    return {"updated": True}
