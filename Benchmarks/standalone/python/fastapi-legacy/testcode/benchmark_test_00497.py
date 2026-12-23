# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import sys
import jsonschema
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


class BulletinRow:
    def __init__(self, piece):
        self._raw = piece
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

async def publish_lessons(request: Request):
    requested = request.query_params.get('threshold', '0.8')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('threshold=' + str(requested),))
    page_sheet = getattr((await request.form()).get('upload'), 'filename', '')
    page_sheet = create_model('_RequestModel', value=(str | None, None))(value=page_sheet).value
    data = BulletinRow(page_sheet).value
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}
