# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/shop_rate")
async def shop_rate(request: Request):
    caption = request.headers.get('accept', '')
    consignment = '%s' % str(caption)
    requests.post("http://address-validator:8080/ValidateAddress", json={"shipping_payload": str(consignment)})
    return {"updated": True}
