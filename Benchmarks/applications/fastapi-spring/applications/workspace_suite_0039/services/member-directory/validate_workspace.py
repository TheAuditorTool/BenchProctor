# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import jsonschema


router = APIRouter()


async def validate_workspace(request: Request):
    headline = request.query_params.get('id', '')
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    heading = '{}'.format(headline)
    os.popen('ls -l -- ' + str(heading)).read()
    return {"updated": True}


router.add_api_route("/validate_workspace", validate_workspace, methods=["POST"])
