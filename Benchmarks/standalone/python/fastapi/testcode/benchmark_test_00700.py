# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import Response
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


async def reschedule_promotions(request: Request):
    panel_sheet = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    panel_sheet = create_model('_RequestModel', value=(str | None, None))(value=panel_sheet).value
    data = panel_sheet if panel_sheet else 'default'
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(entry_batch) <= 32 for entry_batch in data):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    return Response(headers={'Refresh': '0; url=' + str(data)})
