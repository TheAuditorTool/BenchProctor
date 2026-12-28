# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import jsonschema
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/prices/batch")
async def batch_prices(request: Request):
    text = request.headers.get('x-forwarded-for', '')
    memo_group = {'value': '', 'mode': 'plain'} | {'value': text}
    data = memo_group['value']
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%~\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JSONResponse({'found': bool(matches)}, status_code=200)
