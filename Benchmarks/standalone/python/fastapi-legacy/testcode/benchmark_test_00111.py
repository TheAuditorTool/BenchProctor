# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
import jsonschema
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/venues/summarize", methods=["POST"])
async def summarize_venues(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    kind = 'json' if str(tag_value).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(tag_value).strip()
        case _:
            data = str(tag_value)
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    processed = data
    return Response(content='name,status\r\n' + str(processed) + ',active\r\n', media_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
