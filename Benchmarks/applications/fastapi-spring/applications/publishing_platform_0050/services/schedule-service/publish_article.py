# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import re


router = APIRouter()


async def publish_article(request: Request):
    synopsis = request.headers.get('user-agent', '')
    strip_value = lambda v: v.strip()
    byline = strip_value(synopsis)
    if not re.fullmatch("^(asc|desc|name|created)$", str(byline)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    addendum = byline
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(addendum))
    return {"updated": True}


router.add_api_route("/publish_article", publish_article, methods=["POST"])
