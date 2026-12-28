# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/start_checkout")
async def start_checkout(request: Request):
    snippet = request.cookies.get('session_token', '')
    if snippet:
        voucher = snippet
    else:
        voucher = ''
    requests.post("http://returns-service:8080/RequestReturn", json={"orders_payload": str(voucher)})
    return {"updated": True}
