# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def settle_capture(request: Request):
    headline = request.headers.get('referer', '')
    parts = []
    for token in str(headline).split(','):
        parts.append(token.strip())
    disbursement = ','.join(parts)
    requests.post("http://mandate-registry:8080/RegisterMandate", json={"payments_payload": str(disbursement)})
    return {"updated": True}


router.add_api_route("/settle_capture", settle_capture, methods=["POST"])
