# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from dataclasses import dataclass
from app_runtime import db


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/run_settlement")
async def run_settlement(request: Request):
    citation = db.fetch_one('SELECT text FROM comments LIMIT 1')
    form = FormData(payload=citation)
    remittance = form.payload
    requests.post("http://payment-gateway:8080/CapturePayment", json={"billing_payload": str(remittance)})
    return {"updated": True}
