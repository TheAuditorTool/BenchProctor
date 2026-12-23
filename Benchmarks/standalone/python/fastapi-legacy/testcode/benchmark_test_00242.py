# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
import re
from pydantic import BaseModel
from fastapi.responses import JSONResponse
from pydantic import create_model


class AlbumSlip(BaseModel):
    payload: str = ''

router = APIRouter()


async def settle_registrations(request: Request, req: AlbumSlip):
    note = req.payload
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    match {'value': note}:
        case {'value': data}:
            pass
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return Response(content='name,status\r\n' + str(data) + ',active\r\n', media_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})


router.add_api_route("/registrations/settle", settle_registrations, methods=["POST"])
