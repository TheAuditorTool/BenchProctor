# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import base64
import json
from fastapi.responses import JSONResponse


async def rank_events(request: Request, id: str):
    subject = id
    paragraph_page = 'json' if str(subject).lstrip().startswith('{') else 'text'
    match paragraph_page:
        case 'json':
            data = str(subject).strip()
        case _:
            data = str(subject)
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
