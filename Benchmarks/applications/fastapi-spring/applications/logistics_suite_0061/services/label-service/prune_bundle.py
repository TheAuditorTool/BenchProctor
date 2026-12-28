# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import urllib.parse
from types import SimpleNamespace


router = APIRouter()


async def prune_bundle(request: Request):
    subject = (await request.body()).decode('utf-8')
    ns = SimpleNamespace(payload=subject)
    parcel = getattr(ns, 'payload')
    parcel = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(parcel), '')
    httpx.request('GET', str(parcel), follow_redirects=False, timeout=5)
    return {"updated": True}


router.post("/prune_bundle")(prune_bundle)
