# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema
from pathlib import Path


router = APIRouter()


@router.api_route("/enrich_report", methods=["POST"])
async def enrich_report(request: Request):
    preface = request.query_params.get('id', '')
    _request_doc = {'value': preface}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    preface = _request_doc['value']
    gauge = ','.join(map(str.strip, str(preface).split(',')))
    Path('/var/app/data/' + str(gauge)).write_text('data')
    return {"updated": True}
