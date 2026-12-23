# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


router = APIRouter()


@router.post("/summarize_index")
async def summarize_index(request: Request):
    paragraph = request.headers.get('x-custom-header', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    backorder = [item for item in [paragraph, None] if item is not None][0]
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    backorder = destinations.get(str(backorder), 'https://status.pycdn.io/health')
    requests.head(str(backorder), allow_redirects=False, timeout=5)
    return {"updated": True}
