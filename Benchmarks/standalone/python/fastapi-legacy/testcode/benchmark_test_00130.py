# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import urllib.parse
from pydantic import create_model


router = APIRouter()


async def split_credits(request: Request):
    column = ((await request.form()).getlist('tags') or [''])[0]
    column = create_model('_RequestModel', value=(str | None, None))(value=column).value
    if column:
        data = column
    else:
        data = ''
    requested = request.query_params.get('tab', 'summary')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.headers['set-cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('tab', requested, secure=True, httponly=True, samesite='Strict')
    return resp


router.add_api_route("/credits/split", split_credits, methods=["POST"])
