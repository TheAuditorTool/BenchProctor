# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.post("/format_receipt")
async def format_receipt(request: Request):
    transcript = request.headers.get('authorization', '')
    strip_value = lambda v: v.strip()
    backorder = strip_value(transcript)
    subprocess.run(['echo', backorder], shell=False)
    return {"updated": True}
