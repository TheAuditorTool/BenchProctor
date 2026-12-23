# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import urllib.parse
from fastapi.responses import JSONResponse
from pydantic import create_model


async def resume_credits(request: Request):
    portion = ((await request.form()).getlist('tags') or [''])[0]
    portion = create_model('_RequestModel', value=(str | None, None))(value=portion).value
    data = ' '.join(str(portion).split())
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JSONResponse({'status': 'ok'}, headers={'Set-Cookie': '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})
