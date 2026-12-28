# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jwt
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class FolioRow(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/lots/reschedule")
async def reschedule_lots(request: Request, req: FolioRow):
    heading = req.payload
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    data = '{}'.format(heading)
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
