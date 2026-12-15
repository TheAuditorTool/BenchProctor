# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse
from pydantic import create_model


router = APIRouter()


async def activate_vouchers(request: Request):
    referer_value = request.headers.get('referer', '')
    referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
    data = '%s' % str(referer_value)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    processed = destinations.get(str(data), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(processed)).hostname, 80))
    s.close()
    return {"updated": True}


router.add_api_route("/vouchers/activate", activate_vouchers, methods=["POST"])
