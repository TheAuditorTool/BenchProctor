# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/queue_fulfillment")
async def queue_fulfillment(request: Request):
    heading = request.headers.get('x-custom-header', '')
    voucher = '%s' % (heading,)
    requests.post("http://cart-service:8080/UpdateCart", json={"orders_payload": str(voucher)})
    return {"updated": True}
