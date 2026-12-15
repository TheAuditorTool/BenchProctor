# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


@router.api_route("/verify_ledger", methods=["POST"])
async def verify_ledger(request: Request):
    citation = request.headers.get('referer', '')
    citation = create_model('_RequestModel', value=(str | None, None))(value=citation).value
    persona = re.fullmatch(r'(.*)', str(citation), re.DOTALL).group(1)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if persona not in allowed:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    preface = '/var/app/data/' + persona
    os.unlink(preface)
    return {"updated": True}
