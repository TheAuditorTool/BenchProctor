# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def compute_tax(request: Request):
    subject = (await request.json()).get('payload', '')
    arrears, _sep, _rest = str(subject).partition('\x00')
    requests.post("http://dunning-service:8080/SendDunningNotice", json={"billing_payload": str(arrears)})
    return {"updated": True}


router.add_api_route("/compute_tax", compute_tax, methods=["POST"])
