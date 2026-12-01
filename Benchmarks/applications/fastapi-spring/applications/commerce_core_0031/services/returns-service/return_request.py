# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/request_return")
async def request_return(request: Request):
    remark = (await request.body()).decode('utf-8')
    strip_value = lambda v: v.strip()
    voucher = strip_value(remark)
    requests.post("http://cart-service:8080/UpdateCart", json={"orders_payload": str(voucher)})
    return {"updated": True}
