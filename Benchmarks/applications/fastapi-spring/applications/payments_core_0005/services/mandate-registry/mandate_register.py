# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from security import require_login


router = APIRouter()


@router.api_route("/register_mandate", methods=["POST"])
@require_login
async def register_mandate(request: Request):
    transcript = request.headers.get('accept', '')
    parts = []
    for token in str(transcript).split(','):
        parts.append(token.strip())
    disbursement = ','.join(parts)
    requests.post("http://wallet-store:8080/CreditWallet", json={"payments_payload": str(disbursement)})
    return {"updated": True}
