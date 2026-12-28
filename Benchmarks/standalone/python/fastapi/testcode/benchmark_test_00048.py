# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
import re
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class LogbookLeaf(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/trips/price")
async def price_trips(request: Request, req: LogbookLeaf):
    phrase = req.payload
    section_batch = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(section_batch)
    phrase = section_batch['value']
    data = '%s' % (phrase,)
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}
