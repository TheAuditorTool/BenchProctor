# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import json
import urllib.parse
from pydantic import create_model


router = APIRouter()


@router.api_route("/packages/activate", methods=["POST"])
async def activate_packages(request: Request):
    fragment = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
    data = str(fragment).replace('\x00', '')
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    requests.post(str(data), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return {"updated": True}
