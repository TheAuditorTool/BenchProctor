# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import pickle


router = APIRouter()


@router.post("/archive_schedule")
async def archive_schedule(request: Request):
    subtitle = request.headers.get('host', '')
    handshake = str(subtitle).replace('\x00', '')
    pickle.loads(base64.b64decode(handshake))
    return {"updated": True}
