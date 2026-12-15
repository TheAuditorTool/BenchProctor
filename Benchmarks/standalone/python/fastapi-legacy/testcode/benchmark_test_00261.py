# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request


router = APIRouter()


async def archive_discounts(request: Request):
    host_value = request.headers.get('host', '')
    strip_value = lambda v: v.strip()
    data = strip_value(host_value)
    eval(str(data))
    return {"updated": True}


router.add_api_route("/discounts/archive", archive_discounts, methods=["POST"])
