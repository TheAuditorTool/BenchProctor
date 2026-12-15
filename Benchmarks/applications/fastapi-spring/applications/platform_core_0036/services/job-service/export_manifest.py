# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema
from pathlib import Path


router = APIRouter()


async def export_manifest(request: Request):
    blurb = request.query_params.get('id', '')
    _request_doc = {'value': blurb}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    blurb = _request_doc['value']
    handshake = '{}'.format(blurb)
    Path('/var/app/data/' + str(handshake)).write_text('data')
    return {"updated": True}


router.add_api_route("/export_manifest", export_manifest, methods=["POST"])
