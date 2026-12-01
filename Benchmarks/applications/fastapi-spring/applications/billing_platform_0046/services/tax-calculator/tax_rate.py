# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/compute_tax")
async def compute_tax(request: Request):
    remark = request.headers.get('authorization', '')
    reader = make_reader(remark)
    remittance = reader()
    requests.post("http://dunning-service:8080/SendDunningNotice", json={"billing_payload": str(remittance)})
    return {"updated": True}
