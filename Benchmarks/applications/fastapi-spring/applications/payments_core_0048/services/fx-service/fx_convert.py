# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import json


router = APIRouter()


async def convert_fx(request: Request):
    tagline = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    parts = []
    for token in str(tagline).split(','):
        parts.append(token.strip())
    disbursement = ','.join(parts)
    requests.post("http://reconcile-service:8080/RunReconciliation", json={"payments_payload": str(disbursement)})
    return {"updated": True}


router.post("/convert_fx")(convert_fx)
