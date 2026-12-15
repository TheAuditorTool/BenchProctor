# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from pydantic import create_model


router = APIRouter()


async def validate_summary(request: Request):
    citation = ((await request.form()).getlist('tags') or [''])[0]
    citation = create_model('_RequestModel', value=(str | None, None))(value=citation).value
    dunning = '%s' % (citation,)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    remittance = destinations.get(str(dunning), 'https://status.pycdn.io/health')
    httpx.request('GET', str(remittance), follow_redirects=False, timeout=5)
    return {"updated": True}


router.post("/validate_summary")(validate_summary)
