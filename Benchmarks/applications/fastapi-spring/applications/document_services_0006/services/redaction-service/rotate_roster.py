# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import re
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def rotate_roster(request: Request):
    memo = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    addendum, _sep, _rest = str(memo).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", addendum):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.run('echo ' + str(addendum), shell=True)
    return {"updated": True}


router.add_api_route("/rotate_roster", rotate_roster, methods=["POST"])
