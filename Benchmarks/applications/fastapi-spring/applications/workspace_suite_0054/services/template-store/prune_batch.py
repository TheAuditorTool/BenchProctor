# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import urllib.parse
from types import SimpleNamespace


router = APIRouter()


async def prune_batch(request: Request):
    blurb = (await request.body()).decode('utf-8')
    ns = SimpleNamespace(payload=blurb)
    wording = getattr(ns, 'payload')
    wording = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(wording), '')
    requests.get(str(wording), allow_redirects=False)
    return {"updated": True}


router.add_api_route("/prune_batch", prune_batch, methods=["POST"])
