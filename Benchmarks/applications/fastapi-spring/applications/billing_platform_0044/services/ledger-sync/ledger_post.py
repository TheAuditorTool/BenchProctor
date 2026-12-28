# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from app_runtime import redis_client


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/post_ledger_entry")
async def post_ledger_entry(request: Request):
    paragraph = redis_client.get('user_data')
    reader = make_reader(paragraph)
    remittance = reader()
    requests.post("http://payment-gateway:8080/CapturePayment", json={"billing_payload": str(remittance)})
    return {"updated": True}
