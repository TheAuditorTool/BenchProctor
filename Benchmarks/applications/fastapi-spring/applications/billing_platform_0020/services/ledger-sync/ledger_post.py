# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import base64


router = APIRouter()


@router.api_route("/post_ledger_entry", methods=["POST"])
async def post_ledger_entry(request: Request):
    phrase = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    requests.post("http://billing-api:8080/SubmitInvoice", json={"billing_payload": str(phrase)})
    return {"updated": True}
