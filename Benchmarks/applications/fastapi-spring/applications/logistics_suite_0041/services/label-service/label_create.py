# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/create_label")
async def create_label(request: Request):
    passage = request.cookies.get('session_token', '')
    parcel = bytes.fromhex(passage).decode('utf-8', 'ignore')
    requests.post("http://rate-shopper:8080/ShopRate", json={"shipping_payload": str(parcel)})
    return {"updated": True}
