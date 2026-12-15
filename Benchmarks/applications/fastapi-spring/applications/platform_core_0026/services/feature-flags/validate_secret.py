# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema


router = APIRouter()


@router.api_route("/validate_secret", methods=["POST"])
async def validate_secret(request: Request):
    note = request.query_params.get('id', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    persona = '%s' % str(note)
    subprocess.check_output('ls -l -- ' + str(persona), shell=True)
    return {"updated": True}
