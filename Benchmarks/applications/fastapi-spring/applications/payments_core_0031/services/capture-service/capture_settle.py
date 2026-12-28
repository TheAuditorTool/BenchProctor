# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.api_route("/settle_capture", methods=["POST"])
async def settle_capture(request: Request):
    notice = (await request.body()).decode('utf-8')
    disbursement = '{}'.format(notice)
    requests.post("http://wallet-store:8080/CreditWallet", json={"payments_payload": str(disbursement)})
    return {"updated": True}
