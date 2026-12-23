# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/poll_tracking")
async def poll_tracking(request: Request):
    caption = getattr((await request.form()).get('upload'), 'filename', '')
    parcel = '%s' % str(caption)
    requests.post("http://shipping-api:8080/QuoteShipment", json={"shipping_payload": str(parcel)})
    return {"updated": True}
