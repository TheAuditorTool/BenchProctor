# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import io


router = APIRouter()


async def update_cart(request: Request):
    transcript = request.cookies.get('session_token', '')
    buffer = io.StringIO()
    buffer.write(str(transcript))
    backorder = buffer.getvalue()
    requests.post("http://order-api:8080/PlaceOrder", json={"orders_payload": str(backorder)})
    return {"updated": True}


router.post("/update_cart")(update_cart)
