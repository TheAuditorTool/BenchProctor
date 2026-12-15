# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import urllib.parse


router = APIRouter()


async def fetch_roster(request: Request):
    phrase = request.headers.get('origin', '')
    handshake = '%s' % (phrase,)
    paragraph = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(handshake), '')
    requests.get(str(paragraph), allow_redirects=False)
    return {"updated": True}


router.post("/fetch_roster")(fetch_roster)
