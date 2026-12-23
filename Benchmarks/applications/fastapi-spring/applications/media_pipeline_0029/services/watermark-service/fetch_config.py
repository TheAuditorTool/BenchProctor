# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def fetch_config(request: Request, id: str):
    phrase = request.path_params.get('id', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    parts = []
    for token in str(phrase).split(','):
        parts.append(token.strip())
    montage = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", montage):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.system('echo ' + str(montage))
    return {"updated": True}


router.add_api_route("/fetch_config/{id:path}", fetch_config, methods=["POST"])
