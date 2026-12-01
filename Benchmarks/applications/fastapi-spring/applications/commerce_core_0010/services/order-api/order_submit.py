# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/place_order")
async def place_order(request: Request):
    transcript = request.headers.get('x-custom-header', '')
    voucher = bytes.fromhex(transcript).decode('utf-8', 'ignore')
    requests.post("http://cart-service:8080/UpdateCart", json={"orders_payload": str(voucher)})
    return {"updated": True}
