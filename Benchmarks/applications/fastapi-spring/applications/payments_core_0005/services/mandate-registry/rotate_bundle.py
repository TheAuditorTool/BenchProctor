# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import jsonschema


router = APIRouter()


@router.api_route("/rotate_bundle", methods=["POST"])
async def rotate_bundle(request: Request):
    transcript = request.query_params.get('id', '')
    _request_doc = {'value': transcript}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    transcript = _request_doc['value']
    parts = []
    for token in str(transcript).split(','):
        parts.append(token.strip())
    disbursement = ','.join(parts)
    requests.get(str(disbursement), allow_redirects=False)
    return {"updated": True}
