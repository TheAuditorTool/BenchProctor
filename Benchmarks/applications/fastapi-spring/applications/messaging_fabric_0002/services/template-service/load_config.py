# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


router = APIRouter()


async def load_config(request: Request):
    phrase = request.headers.get('x-custom-header', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    entries = {'value': phrase}
    bulletin = entries.get('value', '')
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    bulletin = destinations.get(str(bulletin), 'https://status.pycdn.io/health')
    requests.head(str(bulletin), allow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/load_config", load_config, methods=["POST"])
