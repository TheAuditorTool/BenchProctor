# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import urllib.parse
from fastapi.responses import JSONResponse
import jsonschema


async def archive_partners(request: Request):
    fragment = request.headers.get('referer', '')
    _request_doc = {'value': fragment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    fragment = _request_doc['value']
    note_piece = 'json' if str(fragment).lstrip().startswith('{') else 'text'
    match note_piece:
        case 'json':
            data = str(fragment).strip()
        case _:
            data = str(fragment)
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JSONResponse({'status': 'ok'}, headers={'Set-Cookie': '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})
