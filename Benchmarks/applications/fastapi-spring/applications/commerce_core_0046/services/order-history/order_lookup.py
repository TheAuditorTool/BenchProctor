# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/lookup_order")
async def lookup_order(request: Request):
    transcript = request.query_params.get('id', '')
    parts = str(transcript).split(',')
    voucher = ' '.join(parts)
    requests.post("http://checkout-gateway:8080/StartCheckout", json={"orders_payload": str(voucher)})
    return {"updated": True}
