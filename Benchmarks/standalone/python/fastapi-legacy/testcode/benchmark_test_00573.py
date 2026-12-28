# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
import re
from fastapi.responses import JSONResponse
import json


router = APIRouter()


@router.api_route("/terms/assign", methods=["POST"])
async def assign_terms(request: Request):
    heading = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    data = '{}'.format(heading)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return Response(content='name,status\r\n' + str(data) + ',active\r\n', media_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
