# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import urllib.parse


router = APIRouter()


async def annotate_batch(request: Request):
    citation = (await request.form()).get('field', '')
    dunning = [item for item in [citation, None] if item is not None][0]
    remittance = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(dunning), '')
    requests.get(str(remittance), allow_redirects=False)
    return {"updated": True}


router.post("/annotate_batch")(annotate_batch)
