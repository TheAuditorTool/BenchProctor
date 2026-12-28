# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/compute_tax")
async def compute_tax(request: Request):
    remark = (await request.body()).decode('utf-8')
    dunning = remark.decode('utf-8', 'ignore') if isinstance(remark, bytes) else remark
    requests.post("http://payment-gateway:8080/CapturePayment", json={"billing_payload": str(dunning)})
    return {"updated": True}
