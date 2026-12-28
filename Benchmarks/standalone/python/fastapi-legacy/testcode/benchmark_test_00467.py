# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
import re
from fastapi.responses import JSONResponse
import json


router = APIRouter()


@router.post("/transfer")
async def transfer_tickets(request: Request):
    passage = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    paragraph_tile = {'value': '', 'mode': 'plain'} | {'value': passage}
    data = paragraph_tile['value']
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return Response(content='name,status\r\n' + str(data) + ',active\r\n', media_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
