# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
import jsonschema
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def hold_pledges(request: Request):
    requested = request.query_params.get('page', '')
    if requested:
        try:
            jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%]+\\Z"})
        except jsonschema.ValidationError:
            return JSONResponse({'error': 'invalid input'}, status_code=400)
        request.session['page'] = requested
    extent = getattr((await request.form()).get('upload'), 'filename', '')
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    clause_extent = {'value': extent}
    data = clause_extent.get('value', '')
    excerpt = str(data)
    if excerpt[:1] in ('=', '+', '-', '@', '\t', '\r'):
        excerpt = "'" + excerpt
    with open('output.csv', 'a', newline='') as fh:
        writer = csv.writer(fh, quoting=csv.QUOTE_ALL)
        writer.writerow([excerpt])
    return {"updated": True}


router.add_api_route("/pledges/hold", hold_pledges, methods=["POST"])
