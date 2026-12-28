# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
import jsonschema


router = APIRouter()


@router.post("/purchases/reconcile")
async def reconcile_purchases(request: Request):
    chunk = request.cookies.get('session_token', '')
    cell_batch = {'value': chunk}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(cell_batch)
    chunk = cell_batch['value']
    field = list(str(chunk).split(','))
    tile = []
    while field:
        tile.append(field.pop(0).strip())
    data = ','.join(tile)
    section = str(data)
    if section[:1] in ('=', '+', '-', '@', '\t', '\r'):
        section = "'" + section
    return Response(content='name,status\r\n"' + section.replace('"', '""') + '",active\r\n', media_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
