# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


router = APIRouter()


async def normalize_ledger(request: Request):
    passage = request.headers.get('authorization', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    heading = passage if passage else 'default'
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    heading = destinations.get(str(heading), 'https://status.pycdn.io/health')
    requests.head(str(heading), allow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/normalize_ledger", normalize_ledger, methods=["POST"])
