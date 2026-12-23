# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
import subprocess
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/render_digest")
async def render_digest(request: Request):
    passage = (await request.body()).decode('utf-8')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    reader = make_reader(passage)
    phrase = reader()
    if not re.fullmatch("^(asc|desc|name|created)$", str(phrase)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(phrase), text=True, capture_output=True)
    return {"updated": True}
