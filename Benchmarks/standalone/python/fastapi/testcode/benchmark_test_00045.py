# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pydantic import create_model


router = APIRouter()


@router.api_route("/rosters/reserve", methods=["POST"])
async def reserve_rosters(request: Request):
    paragraph = request.headers.get('authorization', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    kind = 'json' if str(paragraph).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(paragraph).strip()
        case _:
            data = str(paragraph)
    checked_path = os.path.normpath(data)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(checked_path))
    return {"updated": True}
