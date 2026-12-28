# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema


router = APIRouter()


@router.post("/returns/batch")
async def batch_returns(request: Request):
    section = (await request.body()).decode('utf-8')
    item_page = {'value': section}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(item_page)
    section = item_page['value']
    data = ','.join(map(str.strip, str(section).split(',')))
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return {"updated": True}
