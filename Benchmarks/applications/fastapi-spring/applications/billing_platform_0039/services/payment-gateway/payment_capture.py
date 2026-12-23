# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/capture_payment")
async def capture_payment(request: Request):
    paragraph = requests.get('https://api.partner.example.com/v1/profile').text
    arrears, _sep, _rest = str(paragraph).partition('\x00')
    requests.post("http://ledger-sync:8080/PostLedgerEntry", json={"billing_payload": str(arrears)})
    return {"updated": True}
