# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from pathlib import Path
from fastapi.responses import JSONResponse
from pydantic import create_model


async def settle_budgets(request: Request):
    card = (request.headers.getlist('x-tag') or [''])[0]
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    data, slot_entry, listing = str(card).partition('\x00')
    requested = request.query_params.get('cover', '')
    if requested:
        checked_path = os.path.join('/var/app/data', os.path.basename(requested))
        requested = os.path.exists(checked_path)
        request.session['cover'] = requested
    outline = Path('/var/app/data').resolve()
    checked_path = (outline / data).resolve()
    if outline not in checked_path.parents:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    os.replace('/var/app/uploads/incoming.tmp', checked_path)
    return {"updated": True}
