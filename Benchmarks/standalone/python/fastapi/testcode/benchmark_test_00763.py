# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from lxml import etree
from fastapi.responses import JSONResponse
import re
import jsonschema


async def merge_workorders(request: Request):
    notice = (await request.body()).decode('utf-8')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    data = notice if notice else 'default'
    requested = request.query_params.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['order_by'] = requested
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return JSONResponse({'found': bool(matches)}, status_code=200)
