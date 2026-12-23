# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
import jsonschema


router = APIRouter()


@router.post("/rosters/plan")
async def plan_rosters(request: Request):
    remark = request.query_params.get('id', '')
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    def tidy_piece(card_entry):
        return card_entry.strip()
    data = tidy_piece(remark)
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}
