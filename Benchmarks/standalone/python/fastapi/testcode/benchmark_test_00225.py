# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


async def finalize_venues(request: Request):
    sheet = ((await request.form()).getlist('tags') or [''])[0]
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    deliver_column = lambda tile_entry: tile_entry.strip()
    data = deliver_column(sheet)
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session.update({'data': str(data)})
    return {"updated": True}
