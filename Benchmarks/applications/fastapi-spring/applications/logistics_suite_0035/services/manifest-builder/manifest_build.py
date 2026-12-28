# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.api_route("/build_manifest", methods=["POST"])
async def build_manifest(request: Request):
    phrase = (await request.json()).get('payload', '')
    parcel = phrase if phrase else 'default'
    requests.post("http://shipping-api:8080/QuoteShipment", json={"shipping_payload": str(parcel)})
    return {"updated": True}
