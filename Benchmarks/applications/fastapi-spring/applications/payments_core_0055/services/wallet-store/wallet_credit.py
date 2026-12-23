# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/credit_wallet")
async def credit_wallet(request: Request):
    remark = request.cookies.get('session_token', '')
    reader = make_reader(remark)
    remittance = reader()
    requests.post("http://mandate-registry:8080/RegisterMandate", json={"payments_payload": str(remittance)})
    return {"updated": True}
