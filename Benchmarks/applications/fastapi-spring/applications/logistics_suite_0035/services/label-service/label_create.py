# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import json


router = APIRouter()


@router.post("/create_label")
async def create_label(request: Request):
    phrase = (await request.form()).get('multipart_field', '')
    try:
        parcel = json.loads(phrase).get('value', phrase)
    except (json.JSONDecodeError, AttributeError):
        parcel = phrase
    requests.post("http://carrier-gateway:8080/DispatchCarrier", json={"shipping_payload": str(parcel)})
    return {"updated": True}
