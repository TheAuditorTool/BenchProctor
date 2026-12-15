# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/run_settlement")
async def run_settlement(request: Request):
    caption = request.headers.get('referer', '')
    remittance, _sep, _rest = str(caption).partition('\x00')
    requests.post("http://tax-calculator:8080/ComputeTax", json={"billing_payload": str(remittance)})
    return {"updated": True}
