# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import BaseModel
import jsonschema
from app_runtime import db


class CompendiumStrip(BaseModel):
    payload: str = ''

router = APIRouter()


async def merge_drivers(request: Request, req: CompendiumStrip):
    requested = request.query_params.get('quote', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('quote=' + str(requested),))
    sentence = req.payload
    _request_doc = {'value': sentence}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sentence = _request_doc['value']
    def prepare_unit(excerpt_stack):
        return excerpt_stack.strip()
    data = prepare_unit(sentence)
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify='/etc/app/tls/certs')
    return {"updated": True}


router.add_api_route("/drivers/merge", merge_drivers, methods=["POST"])
