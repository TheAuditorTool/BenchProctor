# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class RosterSheet(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/visits/summarize", methods=["POST"])
async def summarize_visits(request: Request, req: RosterSheet):
    slot = req.payload
    extent_part = {'value': slot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(extent_part)
    slot = extent_part['value']
    data = '%s' % (slot,)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}
