# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import base64


router = APIRouter()


@router.post("/lookup_order")
async def lookup_order(request: Request):
    paragraph = request.cookies.get('session_token', '')
    backorder = base64.b64decode(paragraph).decode('utf-8', 'ignore')
    requests.post("http://checkout-gateway:8080/StartCheckout", json={"orders_payload": str(backorder)})
    return {"updated": True}
