# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
from fastapi.responses import JSONResponse
from pydantic import Field, ValidationError, create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.api_route("/bids/archive", methods=["POST"])
async def archive_bids(request: Request):
    piece = request.headers.get('x-forwarded-for', '')
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    form = FormData(payload=piece)
    data = form.payload
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.#%]+$")))(value=str(data))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return {"updated": True}
