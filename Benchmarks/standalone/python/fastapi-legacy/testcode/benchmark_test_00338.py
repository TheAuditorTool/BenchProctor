# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
import jsonschema
from fastapi.responses import JSONResponse
from pydantic import Field, ValidationError, create_model


def gather_leaf(heading):
    def recast_leaf():
        return heading.strip()
    return recast_leaf

router = APIRouter()


@router.post("/estimate")
async def estimate_allocations(request: Request):
    remark_batch = request.cookies.get('session_token', '')
    content = {'value': remark_batch}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(content)
    remark_batch = content['value']
    passage = gather_leaf(remark_batch)
    data = passage()
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.#%]+\\Z")))(value=str(data))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return {"updated": True}
