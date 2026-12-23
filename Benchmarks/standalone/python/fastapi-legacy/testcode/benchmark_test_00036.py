# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


class VolumeLeaf:
    def __init__(self, listing):
        self._raw = listing
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

async def approve_credits(request: Request):
    fragment_slip = ((await request.form()).getlist('tags') or [''])[0]
    fragment_slip = create_model('_RequestModel', value=(str | None, None))(value=fragment_slip).value
    data = VolumeLeaf(fragment_slip).value
    requested = request.query_params.get('cover', 'index.html')
    outline = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(outline, requested))
    if not checked_path.startswith(outline + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    requested = os.path.exists(checked_path)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('cover=' + str(requested),))
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    os.unlink(checked_path)
    return {"updated": True}
