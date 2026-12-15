# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import base64
import json
from fastapi.responses import JSONResponse


async def notify_prescriptions(request: Request, id: str):
    path_value = id
    data = str(path_value).replace('\x00', '')
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
