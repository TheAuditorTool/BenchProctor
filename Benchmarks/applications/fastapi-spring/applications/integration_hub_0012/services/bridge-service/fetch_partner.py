# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import subprocess


router = APIRouter()


@router.post("/fetch_partner")
async def fetch_partner(request: Request):
    subtitle = (await request.body()).decode('utf-8')
    handshake = json.loads(subtitle).get('value', '')
    subprocess.run(['echo', handshake], shell=False)
    return {"updated": True}
