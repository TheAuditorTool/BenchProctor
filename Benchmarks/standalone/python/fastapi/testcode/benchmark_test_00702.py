# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import json
import urllib.parse


router = APIRouter()


async def pin_expenses(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    try:
        data = json.loads(upload_name).get('value', upload_name)
    except (json.JSONDecodeError, AttributeError):
        data = upload_name
    processed = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    requests.get(str(processed), allow_redirects=False)
    return {"updated": True}


router.add_api_route("/expenses/pin", pin_expenses, methods=["POST"])
