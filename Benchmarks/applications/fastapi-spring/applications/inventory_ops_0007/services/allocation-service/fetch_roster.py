# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import subprocess
import jsonschema


router = APIRouter()


@router.api_route("/fetch_roster", methods=["POST"])
async def fetch_roster(request: Request):
    notice = request.query_params.get('id', '')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    if notice not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    restock = notice
    subprocess.run(['sh'], input='ls -l -- ' + str(restock), text=True, capture_output=True)
    return {"updated": True}
