# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


async def enrich_schedule(request: Request):
    memo = request.headers.get('referer', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    addendum = '%s' % (memo,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(addendum)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.unlink('/var/app/data/' + str(addendum))
    return {"updated": True}


router.add_api_route("/enrich_schedule", enrich_schedule, methods=["POST"])
