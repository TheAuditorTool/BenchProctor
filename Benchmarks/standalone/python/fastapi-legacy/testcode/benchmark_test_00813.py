# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import jsonschema
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


async def approve_fleets(request: Request):
    requested = request.query_params.get('limit', '')
    if requested:
        try:
            jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%~\\-]+\\Z"})
        except jsonschema.ValidationError:
            return JSONResponse({'error': 'invalid input'}, status_code=400)
        request.session['limit'] = requested
    sample = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    data = re.fullmatch(r'(.*)', str(sample), re.DOTALL).group(1)
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%~\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return JSONResponse({'found': bool(matches)}, status_code=200)


router.add_api_route("/fleets/approve", approve_fleets, methods=["POST"])
