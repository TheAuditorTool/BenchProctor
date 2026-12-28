# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
import os
from fastapi.responses import JSONResponse
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.api_route("/collect_profile", methods=["POST"])
async def collect_profile(request: Request):
    note = (await request.form()).get('field', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    reader = make_reader(note)
    handshake = reader()
    base_dir = '/var/app/data'
    excerpt = os.path.realpath(os.path.join(base_dir, handshake))
    if not excerpt.startswith(base_dir + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    return FileResponse(excerpt)
