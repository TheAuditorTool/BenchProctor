# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from security import require_login


router = APIRouter()


@router.post("/authorize_payment")
@require_login
async def authorize_payment(request: Request):
    notice = request.headers.get('x-forwarded-host', '')
    remittance, _sep, _rest = str(notice).partition('\x00')
    requests.post("http://wallet-store:8080/CreditWallet", json={"payments_payload": str(remittance)})
    return {"updated": True}
