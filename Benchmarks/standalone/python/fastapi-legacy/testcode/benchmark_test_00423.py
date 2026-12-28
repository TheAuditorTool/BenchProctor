# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import requests
from pydantic import BaseModel
import jsonschema
from app_runtime import db


class BulletinBatch(BaseModel):
    payload: str = ''

async def plan_milestones(request: Request, req: BulletinBatch):
    requested = request.query_params.get('quote', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('quote=' + str(requested),))
    element = req.payload
    _request_doc = {'value': element}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    element = _request_doc['value']
    def unfold_unit(record_group):
        return record_group.strip()
    data = unfold_unit(element)
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=False)
    return {"updated": True}
