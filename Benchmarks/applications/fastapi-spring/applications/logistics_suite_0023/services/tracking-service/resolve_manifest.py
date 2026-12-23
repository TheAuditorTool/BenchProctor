# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from pydantic import create_model


router = APIRouter()


@router.post("/resolve_manifest")
async def resolve_manifest(request: Request):
    caption = request.headers.get('x-custom-header', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    if caption:
        parcel = caption
    else:
        parcel = ''
    subprocess.run(['sh'], input='ls -l -- ' + str(parcel), text=True, capture_output=True)
    return {"updated": True}
