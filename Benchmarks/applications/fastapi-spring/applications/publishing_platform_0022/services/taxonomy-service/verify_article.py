# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse


router = APIRouter()


async def verify_article(request: Request):
    notice = request.query_params.get('id', '')
    addendum = notice if notice else 'default'
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    byline = destinations.get(str(addendum), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(byline)).hostname, 80))
    s.close()
    return {"updated": True}


router.post("/verify_article")(verify_article)
