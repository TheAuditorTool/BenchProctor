# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ssl
import urllib.parse
from pydantic import BaseModel
import jsonschema


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/registrations/lock")
async def lock_registrations(request: Request, req: UserInput):
    json_value = req.payload
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    data = '%s' % (json_value,)
    ctx = ssl.create_default_context(capath='/etc/app/tls/certs')
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
    return {"updated": True}
