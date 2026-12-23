# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


class LeafletTile:
    def __init__(self, piece):
        self._raw = piece
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

async def merge_surveys(request: Request):
    sheet_panel = ((await request.form()).getlist('tags') or [''])[0]
    sheet_panel = create_model('_RequestModel', value=(str | None, None))(value=sheet_panel).value
    data = LeafletTile(sheet_panel).value
    requested = request.query_params.get('cover', 'index.html')
    card = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(card, requested))
    if not checked_path.startswith(card + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    requested = os.path.exists(checked_path)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('cover=' + str(requested),))
    os.unlink('/var/app/data/' + str(data))
    return {"updated": True}
