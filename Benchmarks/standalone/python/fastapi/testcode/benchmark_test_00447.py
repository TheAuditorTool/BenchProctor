# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os


router = APIRouter()


async def estimate_listings(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    strip_value = lambda v: v.strip()
    data = strip_value(tag_header)
    os.popen('ls -l -- ' + str(data)).read()
    return {"updated": True}


router.add_api_route("/listings/estimate", estimate_listings, methods=["POST"])
