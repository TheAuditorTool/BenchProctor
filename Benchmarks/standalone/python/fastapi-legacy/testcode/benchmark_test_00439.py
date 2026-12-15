# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
import jsonschema


router = APIRouter()


@router.post("/surveys/track")
async def track_surveys(request: Request):
    host_value = request.headers.get('host', '')
    data = re.fullmatch(r'(.*)', str(host_value), re.DOTALL).group(1)
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return {"updated": True, "page": page}
