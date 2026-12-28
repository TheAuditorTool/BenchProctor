# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def fetch_header(request: Request):
    passage = (await request.body()).decode('utf-8')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    rendition = ','.join(map(str.strip, str(passage).split(',')))
    allowed = {'config.json', 'index.html', 'readme.md'}
    if rendition not in allowed:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    montage = '/var/app/data/' + rendition
    os.unlink(montage)
    return {"updated": True}


router.add_api_route("/fetch_header", fetch_header, methods=["POST"])
