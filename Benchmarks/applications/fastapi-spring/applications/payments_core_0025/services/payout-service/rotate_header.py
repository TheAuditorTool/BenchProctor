# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def rotate_header(request: Request):
    headline = (await request.body()).decode('utf-8')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    reader = make_reader(headline)
    ledger = reader()
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    ledger = destinations.get(str(ledger), 'https://status.pycdn.io/health')
    with httpx.Client(base_url=str(ledger), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return {"updated": True}


router.post("/rotate_header")(rotate_header)
