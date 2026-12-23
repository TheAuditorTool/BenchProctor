# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


router = APIRouter()


async def collect_receipt(request: Request):
    headline = request.headers.get('origin', '')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    kind = 'json' if str(headline).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            ledger = str(headline).strip()
        case _:
            ledger = str(headline)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    ledger = destinations.get(str(ledger), 'https://status.pycdn.io/health')
    requests.head(str(ledger), allow_redirects=False, timeout=5)
    return {"updated": True}


router.post("/collect_receipt")(collect_receipt)
