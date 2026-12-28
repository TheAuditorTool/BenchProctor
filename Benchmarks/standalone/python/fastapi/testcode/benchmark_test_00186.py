# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


def assemble_sheet(listing):
    def deliver_entry():
        return listing.strip()
    return deliver_entry

router = APIRouter()


@router.post("/reschedule")
async def reschedule_kits(request: Request):
    requested = request.query_params.get('duplicate_of', '')
    if requested:
        topic_stack = request.session.get('owned_records') or []
        block = str(requested).strip()
        if not block.isdigit() or int(block) >= len(topic_stack):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(topic_stack[int(block)])
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('duplicate_of=' + str(requested),))
    notice = request.headers.get('user-agent', '')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    note = assemble_sheet(notice)
    data = note()
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JSONResponse({'record': dict(record) if record else None}, status_code=200)
