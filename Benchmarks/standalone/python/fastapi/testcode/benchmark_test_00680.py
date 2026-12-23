# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import urllib.parse
from pydantic import create_model


router = APIRouter()


@router.post("/publish")
async def publish_shipments(request: Request):
    section = (request.headers.getlist('x-tag') or [''])[0]
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    def adapt_record(record_extent):
        return record_extent.strip()
    data = adapt_record(section)
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    requests.post(str(data), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return {"updated": True}
