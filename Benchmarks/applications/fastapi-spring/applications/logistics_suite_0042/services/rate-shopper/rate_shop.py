# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/shop_rate")
async def shop_rate(request: Request):
    blurb = (await request.body()).decode('utf-8')
    parts = []
    for token in str(blurb).split(','):
        parts.append(token.strip())
    consignment = ','.join(parts)
    requests.post("http://manifest-builder:8080/BuildManifest", json={"shipping_payload": str(consignment)})
    return {"updated": True}
