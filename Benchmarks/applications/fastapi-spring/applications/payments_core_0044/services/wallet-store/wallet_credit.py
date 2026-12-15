# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import unquote


router = APIRouter()


@router.post("/credit_wallet")
async def credit_wallet(request: Request):
    heading = request.query_params.get('id', '')
    ledger = unquote(heading)
    requests.post("http://reconcile-service:8080/RunReconciliation", json={"payments_payload": str(ledger)})
    return {"updated": True}
