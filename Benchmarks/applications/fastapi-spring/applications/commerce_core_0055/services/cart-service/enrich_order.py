# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import urllib.parse
from pydantic import create_model


router = APIRouter()


async def enrich_order(request: Request):
    transcript = request.headers.get('x-custom-header', '')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    backorder = '%s' % (transcript,)
    backorder = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(backorder), '')
    requests.get(str(backorder), allow_redirects=False)
    return {"updated": True}


router.post("/enrich_order")(enrich_order)
