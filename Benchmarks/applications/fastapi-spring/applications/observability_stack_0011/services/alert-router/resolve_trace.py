# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.post("/resolve_trace")
async def resolve_trace(request: Request):
    caption = request.cookies.get('session_token', '')
    gauge = ' '.join(str(caption).split())
    subprocess.run(['echo', gauge], shell=False)
    return {"updated": True}
