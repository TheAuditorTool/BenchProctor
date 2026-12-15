# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import jsonschema


router = APIRouter()


async def validate_threshold(request: Request):
    footnote = (await request.form()).get('field', '')
    _request_doc = {'value': footnote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    footnote = _request_doc['value']
    montage = '%s' % (footnote,)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(montage))
    return {"updated": True}


router.add_api_route("/validate_threshold", validate_threshold, methods=["POST"])
