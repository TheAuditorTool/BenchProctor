# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


router = APIRouter()


async def verify_threshold(request: Request):
    snippet = ((await request.form()).getlist('tags') or [''])[0]
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    backorder = '%s' % (snippet,)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    backorder = destinations.get(str(backorder), 'https://status.pycdn.io/health')
    requests.get(str(backorder), allow_redirects=False)
    return {"updated": True}


router.post("/verify_threshold")(verify_threshold)
