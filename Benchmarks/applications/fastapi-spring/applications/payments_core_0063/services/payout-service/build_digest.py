# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


router = APIRouter()


async def build_digest(request: Request):
    transcript = (await request.body()).decode('utf-8')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    ledger = f'{transcript!s}'
    requests.post(str(ledger), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return {"updated": True}


router.post("/build_digest")(build_digest)
