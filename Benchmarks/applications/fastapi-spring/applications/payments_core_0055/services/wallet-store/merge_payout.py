# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import urllib.parse
from pydantic import create_model


router = APIRouter()


@router.post("/merge_payout")
async def merge_payout(request: Request):
    remark = ((await request.form()).getlist('tags') or [''])[0]
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    parts = str(remark).split(',')
    remittance = ' '.join(parts)
    remittance = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(remittance), '')
    requests.post(str(remittance), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return {"updated": True}
