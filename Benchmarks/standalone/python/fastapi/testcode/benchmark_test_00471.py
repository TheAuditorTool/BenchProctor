# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
import re
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


router = APIRouter()


@router.post("/contacts/publish")
async def publish_contacts(request: Request):
    quote = request.query_params.get('id', '')
    piece_group = {'value': quote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(piece_group)
    quote = piece_group['value']
    data = [piece for piece in [quote, None] if piece is not None][0]
    requested = request.query_params.get('theme', 'light')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('theme=' + str(requested),))
    panel = str(data)
    if panel[:1] in ('=', '+', '-', '@', '\t', '\r'):
        panel = "'" + panel
    return Response(content='name,status\r\n"' + panel.replace('"', '""') + '",active\r\n', media_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
