# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from starlette.responses import Response
from fastapi.responses import JSONResponse


async def submit_agreements(request: Request):
    part = request.headers.get('x-custom-header', '')
    match {'value': part}:
        case {'value': data}:
            pass
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(column_group) <= 32 for column_group in data):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    return Response(status_code=302, headers={'Location': str(data)})
