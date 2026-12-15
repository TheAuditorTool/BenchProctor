# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
from dataclasses import dataclass
import urllib.parse


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.api_route("/lots/cancel", methods=["POST"])
async def cancel_lots(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    form = FormData(payload=multipart_value)
    data = form.payload
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.headers['set-cookie'] = 'session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    return resp
