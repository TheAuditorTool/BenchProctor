# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from lxml import etree
import jsonschema
from fastapi.responses import JSONResponse
import json
import functools
from pydantic import create_model


async def extend_balances(request: Request):
    column = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    column = create_model('_RequestModel', value=(str | None, None))(value=column).value
    field_line = functools.partial(''.join, [str(column)])
    data = field_line()
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%~\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return JSONResponse({'found': bool(matches)}, status_code=200)
