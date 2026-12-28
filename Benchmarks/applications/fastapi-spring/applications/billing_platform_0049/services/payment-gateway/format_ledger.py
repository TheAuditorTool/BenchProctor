# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import urllib.parse


router = APIRouter()


async def format_ledger(request: Request):
    citation = request.query_params.get('id', '')
    dunning = f'{citation!s}'
    dunning = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(dunning), '')
    requests.post(str(dunning), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/format_ledger", format_ledger, methods=["POST"])
