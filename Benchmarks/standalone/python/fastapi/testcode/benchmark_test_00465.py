# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import urllib.parse
from fastapi.responses import JSONResponse


async def plan_menus(request: Request):
    sentence = request.headers.get('x-custom-header', '')
    parts = []
    for subject_page in str(sentence).split(','):
        parts.append(subject_page.strip())
    data = ','.join(parts)
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JSONResponse({'status': 'ok'}, headers={'Set-Cookie': '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})
