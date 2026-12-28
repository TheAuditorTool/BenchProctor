# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
from pydantic import create_model


async def unlock_guests(request: Request):
    remark = request.headers.get('x-forwarded-for', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    data = f'{remark!s}'
    requested = request.query_params.get('folder', '')
    if requested:
        note_line = request.session.get('owned_records') or []
        piece = str(requested).strip()
        if not piece.isdigit() or int(piece) >= len(note_line):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(note_line[int(piece)])
        request.session['folder'] = requested
    if request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JSONResponse({'error': 'not found'}, status_code=404)
    return FileResponse(f'/var/app/documents/{record_id}.pdf', media_type='application/pdf')
