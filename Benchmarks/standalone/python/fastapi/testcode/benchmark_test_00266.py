# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
import jsonschema
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


@router.post("/rate")
async def rate_installments(request: Request):
    passage = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    data, detail_sheet, snapshot = str(passage).partition('\x00')
    requested = request.query_params.get('per_page', '')
    if requested:
        try:
            jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%]+\\Z"})
        except jsonschema.ValidationError:
            return JSONResponse({'error': 'invalid input'}, status_code=400)
        request.session['per_page'] = requested
    return Response(content='name,status\r\n' + str(data) + ',active\r\n', media_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
