# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import jsonschema
from fastapi import Form
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/reservations/publish")
async def publish_reservations(request: Request, field: str = Form('')):
    sentence = field
    try:
        jsonschema.validate(str(sentence), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%~\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(sentence) + '"]')
    matches = find_user(tree)
    return JSONResponse({'found': bool(matches)}, status_code=200)
