# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.post("/build_schedule")
async def build_schedule(request: Request):
    subtitle = request.headers.get('user-agent', '')
    def normalize(value):
        return value.strip()
    addendum = normalize(subtitle)
    subprocess.Popen('echo ' + str(addendum), shell=True).wait()
    return {"updated": True}
