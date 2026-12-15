# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import os


router = APIRouter()


async def submit_invoice(request: Request):
    citation = os.environ.get('BILLING_INPUT_0049', '')
    parts = str(citation).split(',')
    dunning = ' '.join(parts)
    requests.post("http://dunning-service:8080/SendDunningNotice", json={"billing_payload": str(dunning)})
    return {"updated": True}


router.post("/submit_invoice")(submit_invoice)
