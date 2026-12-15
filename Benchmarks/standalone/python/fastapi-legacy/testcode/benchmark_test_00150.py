# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import sys
from fastapi.responses import JSONResponse
import json
import re
import jsonschema


router = APIRouter()


@router.post("/create")
async def create_workorders(request: Request):
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    data = f'{graphql_var!s}'
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    subprocess.run([sys.executable, '-c', str(processed)], timeout=5, check=False)
    return {"updated": True}
