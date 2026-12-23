# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def enrich_config(request: Request):
    preface = request.headers.get('x-custom-header', '')
    preface = create_model('_RequestModel', value=(str | None, None))(value=preface).value
    options = {'value': '', 'mode': 'plain'} | {'value': preface}
    backorder = options['value']
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", backorder):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(backorder))
    return {"updated": True}


router.post("/enrich_config")(enrich_config)
