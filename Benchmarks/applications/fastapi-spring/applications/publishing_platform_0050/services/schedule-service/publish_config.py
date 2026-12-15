# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


class RequestContext:
    def __init__(self, payload, source='http'):
        self.payload = payload
        self.source = source

router = APIRouter()


async def publish_config(request: Request):
    synopsis = getattr((await request.form()).get('upload'), 'filename', '')
    ctx = RequestContext(synopsis, source='form')
    byline = ctx.payload
    requests.head(str(byline), allow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/publish_config", publish_config, methods=["POST"])
