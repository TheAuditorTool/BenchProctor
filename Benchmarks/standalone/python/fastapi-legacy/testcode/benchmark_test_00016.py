# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import requests
from fastapi import Form
from pydantic import create_model


router = APIRouter()


async def notify_accounts(request: Request, field: str = Form('')):
    clause_extent = field
    clause_extent = create_model('_RequestModel', value=(str | None, None))(value=clause_extent).value
    adapt_column = lambda clause_group: clause_group.strip()
    data = adapt_column(clause_extent)
    requested = request.query_params.get('quote', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
        request.session['quote'] = requested
    with httpx.Client(verify=False, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return {"updated": True}


router.add_api_route("/accounts/notify", notify_accounts, methods=["POST"])
