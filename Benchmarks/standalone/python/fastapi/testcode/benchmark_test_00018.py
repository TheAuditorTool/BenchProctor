# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
import jsonschema


router = APIRouter()


@router.api_route("/facilities/reopen", methods=["POST"])
async def reopen_facilities(request: Request):
    piece = request.cookies.get('session_token', '')
    slot_unit = {'value': piece}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(slot_unit)
    piece = slot_unit['value']
    chunk = list(str(piece).split(','))
    sentence = []
    while chunk:
        sentence.append(chunk.pop(0).strip())
    data = ','.join(sentence)
    return Response(content='name,status\r\n' + str(data) + ',active\r\n', media_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
