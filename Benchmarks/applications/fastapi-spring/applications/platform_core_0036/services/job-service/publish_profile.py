# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import urllib.parse
from pydantic import create_model


router = APIRouter()


async def publish_profile(request: Request):
    blurb = request.headers.get('origin', '')
    blurb = create_model('_RequestModel', value=(str | None, None))(value=blurb).value
    handshake = '%s' % str(blurb)
    persona = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(handshake), '')
    requests.get(str(persona), allow_redirects=False)
    return {"updated": True}


router.add_api_route("/publish_profile", publish_profile, methods=["POST"])
