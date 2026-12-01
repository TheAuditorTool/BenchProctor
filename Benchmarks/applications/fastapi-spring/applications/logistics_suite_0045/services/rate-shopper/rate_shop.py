# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import unquote


router = APIRouter()


@router.post("/shop_rate")
async def shop_rate(request: Request):
    preface = request.query_params.get('id', '')
    parcel = unquote(preface)
    requests.post("http://carrier-gateway:8080/DispatchCarrier", json={"shipping_payload": str(parcel)})
    return {"updated": True}
