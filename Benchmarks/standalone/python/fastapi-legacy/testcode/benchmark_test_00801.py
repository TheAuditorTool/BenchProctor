# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import urllib.parse
from pydantic import create_model


router = APIRouter()


@router.post("/jobs/publish")
async def publish_jobs(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    if tag_value:
        data = tag_value
    else:
        data = ''
    processed = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    requests.post(str(processed), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return {"updated": True}
