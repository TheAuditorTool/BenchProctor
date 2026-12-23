# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema
import jwt
from app_runtime import db


class CasebookColumn(BaseModel):
    payload: str = ''

async def plan_grants(request: Request, req: CasebookColumn):
    memo = req.payload
    fragment_tile = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(fragment_tile)
    memo = fragment_tile['value']
    data = '%s' % (memo,)
    requested = request.query_params.get('badge', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('badge=' + str(requested),))
    with open('/etc/app/keys/issuer.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal')
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
