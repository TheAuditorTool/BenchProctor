# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/shop_rate")
async def shop_rate(request: Request):
    heading = (await request.form()).get('multipart_field', '')
    strip_value = lambda v: v.strip()
    parcel = strip_value(heading)
    requests.post("http://manifest-builder:8080/BuildManifest", json={"shipping_payload": str(parcel)})
    return {"updated": True}
