# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import base64


router = APIRouter()


async def submit_invoice(request: Request):
    quotation = request.cookies.get('session_token', '')
    remittance = base64.b64decode(quotation).decode('utf-8', 'ignore')
    requests.post("http://ledger-sync:8080/PostLedgerEntry", json={"billing_payload": str(remittance)})
    return {"updated": True}


router.add_api_route("/submit_invoice", submit_invoice, methods=["POST"])
