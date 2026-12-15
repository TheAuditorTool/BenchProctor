# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pydantic import create_model


router = APIRouter()


@router.post("/merge_manifest")
async def merge_manifest(request: Request):
    transcript = request.headers.get('x-custom-header', '')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    persona = str(transcript)[:1048576]
    handshake = os.path.join('/var/app/data', os.path.basename(persona))
    os.unlink(handshake)
    return {"updated": True}
