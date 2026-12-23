# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def render_batch(request: Request):
    excerpt = (await request.form()).get('field', '')
    consignment = '%s' % str(excerpt)
    requests.head(str(consignment), allow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/render_batch", render_batch, methods=["POST"])
