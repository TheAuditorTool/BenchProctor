# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.post("/approve")
async def approve_forecasts(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    strip_value = lambda v: v.strip()
    data = strip_value(tag_header)
    subprocess.run(['echo', data], shell=False)
    return {"updated": True}
