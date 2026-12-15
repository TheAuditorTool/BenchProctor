# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def queue_fulfillment(request: Request):
    snippet = (await request.body()).decode('utf-8')
    voucher = [item for item in [snippet, None] if item is not None][0]
    requests.post("http://cart-service:8080/UpdateCart", json={"orders_payload": str(voucher)})
    return {"updated": True}


router.post("/queue_fulfillment")(queue_fulfillment)
