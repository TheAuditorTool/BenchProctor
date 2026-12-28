# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


@dataclass
class PortfolioColumn:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/invoices/reschedule")
async def reschedule_invoices(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    xml_value = create_model('_RequestModel', value=(str | None, None))(value=xml_value).value
    heading = PortfolioColumn(payload=xml_value)
    data = heading.payload
    requested = request.query_params.get('duplicate_of', '')
    if requested:
        note_lot = request.session.get('owned_records') or []
        posting = str(requested).strip()
        if not posting.isdigit() or int(posting) >= len(note_lot):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(note_lot[int(posting)])
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('duplicate_of=' + str(requested),))
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JSONResponse({'deleted': len(ids)}, status_code=200)
