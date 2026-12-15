# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import functools


router = APIRouter()


async def resume_purchases(request: Request):
    ua_value = request.headers.get('user-agent', '')
    assemble = functools.partial(''.join, [str(ua_value)])
    data = assemble()
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
    return {"updated": True}


router.add_api_route("/purchases/resume", resume_purchases, methods=["POST"])
