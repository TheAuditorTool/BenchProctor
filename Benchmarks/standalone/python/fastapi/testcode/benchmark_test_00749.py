# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import urllib.parse
from pydantic import create_model


router = APIRouter()


@router.api_route("/rewards/track", methods=["POST"])
async def track_rewards(request: Request):
    requested = request.query_params.get('view', 'default')
    draft = getattr((await request.form()).get('upload'), 'filename', '')
    draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
    pending = list(str(draft).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.headers['set-cookie'] = '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('__Host-view', requested, secure=True, httponly=True, samesite='Strict')
    return resp
