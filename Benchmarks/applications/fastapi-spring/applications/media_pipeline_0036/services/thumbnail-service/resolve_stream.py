# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def resolve_stream(request: Request):
    paragraph = ((await request.form()).getlist('tags') or [''])[0]
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    montage = ','.join(map(str.strip, str(paragraph).split(',')))
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", montage):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(montage))
    return {"updated": True}


router.add_api_route("/resolve_stream", resolve_stream, methods=["POST"])
