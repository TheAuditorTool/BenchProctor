# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jwt
import os
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class NotebookField(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/registrations/estimate")
async def estimate_registrations(request: Request, req: NotebookField):
    phrase = req.payload
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    data = '{}'.format(phrase)
    listing_record = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
    with open('/etc/app/keys/' + listing_record + '.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
