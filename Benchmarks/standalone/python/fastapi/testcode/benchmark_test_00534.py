# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import html
from fastapi.responses import HTMLResponse
from fastapi.responses import JSONResponse
from pydantic import create_model


async def assign_contracts(request: Request):
    draft = (request.headers.getlist('x-tag') or [''])[0]
    draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
    clause_row = list(str(draft).split(','))
    snapshot = []
    while clause_row:
        snapshot.append(clause_row.pop(0).strip())
    data = ','.join(snapshot)
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(clause_column) <= 32 for clause_column in data):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return HTMLResponse(page)
