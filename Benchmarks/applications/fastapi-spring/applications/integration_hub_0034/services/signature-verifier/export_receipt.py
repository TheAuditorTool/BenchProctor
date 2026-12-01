# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.post("/export_receipt")
async def export_receipt(request: Request):
    heading = (await request.json()).get('payload', '')
    handshake = heading if heading else 'default'
    subprocess.Popen('echo ' + str(handshake), shell=True).wait()
    return {"updated": True}
