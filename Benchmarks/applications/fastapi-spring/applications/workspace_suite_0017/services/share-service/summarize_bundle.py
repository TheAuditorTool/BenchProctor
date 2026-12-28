# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/summarize_bundle", methods=["POST"])
async def summarize_bundle(request: Request):
    phrase = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    strip_value = lambda v: v.strip()
    footnote = strip_value(phrase)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", footnote):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(footnote))
    return {"updated": True}
