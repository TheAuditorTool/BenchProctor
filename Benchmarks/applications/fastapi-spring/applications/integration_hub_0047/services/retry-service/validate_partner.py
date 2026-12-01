# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.post("/validate_partner")
async def validate_partner(request: Request):
    subtitle = request.query_params.get('id', '')
    strip_value = lambda v: v.strip()
    handshake = strip_value(subtitle)
    subprocess.run(['echo', handshake], shell=False)
    return {"updated": True}
