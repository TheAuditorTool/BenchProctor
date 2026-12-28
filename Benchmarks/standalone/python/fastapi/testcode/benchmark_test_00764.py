# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from fastapi.responses import JSONResponse
import re
import jsonschema


def condense_stack(record):
    def assemble_leaf():
        return record.strip()
    return assemble_leaf

router = APIRouter()


@router.api_route("/subscriptions/track", methods=["POST"])
async def track_subscriptions(request: Request):
    requested = request.query_params.get('archived', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session['archived'] = requested
    detail_page = (await request.body()).decode('utf-8')
    _request_doc = {'value': detail_page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    detail_page = _request_doc['value']
    tile = condense_stack(detail_page)
    data = tile()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return JSONResponse({'found': bool(matches)}, status_code=200)
