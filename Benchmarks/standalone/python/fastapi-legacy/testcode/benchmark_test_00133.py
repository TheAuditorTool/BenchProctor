# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import io
from fastapi.responses import StreamingResponse
from fastapi.responses import JSONResponse
from pydantic import create_model


async def summarize_pledges(request: Request):
    remark = request.headers.get('x-custom-header', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    match {'value': remark}:
        case {'value': data}:
            pass
    slot_entry = {'config.json', 'index.html', 'readme.md'}
    if data not in slot_entry:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    checked_path = '/var/app/data/' + data
    outline = io.FileIO(checked_path)
    return StreamingResponse(outline, media_type='application/octet-stream')
