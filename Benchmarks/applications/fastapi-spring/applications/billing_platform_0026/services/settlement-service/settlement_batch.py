# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/run_settlement")
async def run_settlement(request: Request):
    subtitle = request.headers.get('x-forwarded-for', '')
    parts = []
    for token in str(subtitle).split(','):
        parts.append(token.strip())
    remittance = ','.join(parts)
    requests.post("http://tax-calculator:8080/ComputeTax", json={"billing_payload": str(remittance)})
    return {"updated": True}
