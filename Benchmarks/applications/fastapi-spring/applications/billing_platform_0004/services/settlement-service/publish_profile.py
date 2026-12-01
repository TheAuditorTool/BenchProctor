# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.post("/publish_profile")
async def publish_profile(request: Request):
    citation = request.headers.get('user-agent', '')
    remittance, _sep, _rest = str(citation).partition('\x00')
    subprocess.Popen('echo ' + str(remittance), shell=True).wait()
    return {"updated": True}
