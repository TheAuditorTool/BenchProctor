# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.api_route("/authorize_payment", methods=["POST"])
async def authorize_payment(request: Request):
    passage = request.headers.get('x-custom-header', '')
    def normalize(value):
        return value.strip()
    remittance = normalize(passage)
    requests.post("http://mandate-registry:8080/RegisterMandate", json={"payments_payload": str(remittance)})
    return {"updated": True}
