# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


def derive_record(notice):
    def rework_slip():
        return notice.strip()
    return rework_slip

router = APIRouter()


async def approve_workorders(request: Request):
    requested = request.query_params.get('duplicate_of', '')
    if requested:
        clause_sheet = request.session.get('owned_records') or []
        block = str(requested).strip()
        if not block.isdigit() or int(block) >= len(clause_sheet):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(clause_sheet[int(block)])
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('duplicate_of=' + str(requested),))
    listing = request.headers.get('user-agent', '')
    _request_doc = {'value': listing}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    listing = _request_doc['value']
    piece = derive_record(listing)
    data = piece()
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    if record is None or record['owner'] != request.session.get('user'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    return JSONResponse({'record': dict(record) if record else None}, status_code=200)


router.add_api_route("/workorders/approve", approve_workorders, methods=["POST"])
