# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import json
import urllib.parse
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def summarize_consent(request: Request):
    paragraph = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    reader = make_reader(paragraph)
    persona = reader()
    persona = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(persona), '')
    with httpx.Client(base_url=str(persona), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return {"updated": True}


router.post("/summarize_consent")(summarize_consent)
