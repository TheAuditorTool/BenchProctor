# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import urllib.parse


router = APIRouter()


@router.post("/archive_threshold")
async def archive_threshold(request: Request):
    notice = request.query_params.get('id', '')
    remittance = [item for item in [notice, None] if item is not None][0]
    remittance = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(remittance), '')
    requests.get(str(remittance), allow_redirects=False)
    return {"updated": True}
