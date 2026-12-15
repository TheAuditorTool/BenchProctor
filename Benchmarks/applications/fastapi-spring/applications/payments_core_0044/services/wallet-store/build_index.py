# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/build_index")
async def build_index(request: Request):
    heading = request.cookies.get('session_token', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    reader = make_reader(heading)
    ledger = reader()
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    disbursement = destinations.get(str(ledger), 'https://status.pycdn.io/health')
    requests.head(str(disbursement), allow_redirects=False, timeout=5)
    return {"updated": True}
