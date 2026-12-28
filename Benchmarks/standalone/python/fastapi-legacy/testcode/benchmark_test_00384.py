# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
import jsonschema
from fastapi.responses import JSONResponse
import json


logging.basicConfig(level=logging.INFO)

router = APIRouter()


@router.post("/expenses/reconcile")
async def reconcile_expenses(request: Request):
    paragraph = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    sheet_page = []
    for text in str(paragraph).split(','):
        sheet_page.append(text.strip())
    data = ','.join(sheet_page)
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    logging.info('User action: ' + str(data))
    return {"updated": True}
