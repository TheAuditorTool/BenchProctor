# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/start_checkout")
async def start_checkout(request: Request):
    summary = (await request.form()).get('multipart_field', '')
    parts = []
    for token in str(summary).split(','):
        parts.append(token.strip())
    voucher = ','.join(parts)
    requests.post("http://promo-service:8080/ApplyPromo", json={"orders_payload": str(voucher)})
    return {"updated": True}
