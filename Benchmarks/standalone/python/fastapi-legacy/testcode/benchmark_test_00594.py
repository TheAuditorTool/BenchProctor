# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import urllib.parse
from pydantic import create_model


router = APIRouter()


@router.api_route("/events/review", methods=["POST"])
async def review_events(request: Request):
    column = ((await request.form()).getlist('tags') or [''])[0]
    column = create_model('_RequestModel', value=(str | None, None))(value=column).value
    if column:
        data = column
    else:
        data = ''
    requested = request.query_params.get('tab', 'summary')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.headers['set-cookie'] = 'session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('tab', requested, secure=True, httponly=True, samesite='Strict')
    return resp
