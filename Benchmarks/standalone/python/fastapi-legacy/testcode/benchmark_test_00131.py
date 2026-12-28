# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi import Form
from fastapi.responses import JSONResponse
import re
import jsonschema
from app_runtime import db


async def track_teams(request: Request, field: str = Form('')):
    heading = field
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(heading), re.DOTALL).group(1)
    requested = request.query_params.get('parent', '')
    if requested:
        notice_record = request.session.get('owned_records') or []
        posting = str(requested).strip()
        if not posting.isdigit() or int(posting) >= len(notice_record):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(notice_record[int(posting)])
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('parent=' + str(requested),))
    if request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JSONResponse({'archived': changed.rowcount}, status_code=200)
