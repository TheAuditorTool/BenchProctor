# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.api_route("/credit_wallet", methods=["POST"])
async def credit_wallet(request: Request):
    subject = request.headers.get('accept', '')
    parts = []
    for token in str(subject).split(','):
        parts.append(token.strip())
    ledger = ','.join(parts)
    requests.post("http://dispute-service:8080/OpenDispute", json={"payments_payload": str(ledger)})
    return {"updated": True}
