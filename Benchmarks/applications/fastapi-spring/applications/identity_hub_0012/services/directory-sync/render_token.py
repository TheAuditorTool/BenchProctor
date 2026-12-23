# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/render_token")
async def render_token(request: Request):
    passage = request.headers.get('user-agent', '')
    reader = make_reader(passage)
    persona = reader()
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    os.system('echo ' + str(persona))
    return {"updated": True, "page": page}
