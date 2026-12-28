# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import re
from fastapi.responses import JSONResponse
import json
import jsonschema
from app_runtime import db


def condense_lot(page):
    def extend_field():
        return page.strip()
    return extend_field

router = APIRouter()


@router.post("/surveys/merge")
async def merge_surveys(request: Request):
    requested = request.query_params.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('ratio=' + str(requested),))
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    sheet_row = condense_lot(graphql_var)
    data = sheet_row()
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return JSONResponse({'found': bool(matches)}, status_code=200)
