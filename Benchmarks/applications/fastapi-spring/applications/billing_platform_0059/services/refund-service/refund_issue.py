# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def issue_refund(request: Request):
    wording = request.query_params.get('id', '')
    remittance, _sep, _rest = str(wording).partition('\x00')
    requests.post("http://ledger-sync:8080/PostLedgerEntry", json={"billing_payload": str(remittance)})
    return {"updated": True}


router.add_api_route("/issue_refund", issue_refund, methods=["POST"])
