# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/validate_address")
async def validate_address(request: Request):
    snippet = request.headers.get('referer', '')
    if snippet:
        parcel = snippet
    else:
        parcel = ''
    requests.post("http://manifest-builder:8080/BuildManifest", json={"shipping_payload": str(parcel)})
    return {"updated": True}
