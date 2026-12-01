# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.post("/export_receipt")
async def export_receipt(request: Request):
    footnote = (await request.json()).get('payload', '')
    parts = str(footnote).split(',')
    bulletin = ' '.join(parts)
    subprocess.Popen('echo ' + str(bulletin), shell=True).wait()
    return {"updated": True}
