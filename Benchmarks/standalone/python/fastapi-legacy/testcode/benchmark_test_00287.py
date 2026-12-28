# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


@dataclass
class GazetteField:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/refunds/rate")
async def rate_refunds(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    xml_value = create_model('_RequestModel', value=(str | None, None))(value=xml_value).value
    note_item = GazetteField(payload=xml_value)
    data = note_item.payload
    requested = request.query_params.get('duplicate_of', '')
    if requested:
        summary = request.session.get('owned_records') or []
        segment = str(requested).strip()
        if not segment.isdigit() or int(segment) >= len(summary):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(summary[int(segment)])
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('duplicate_of=' + str(requested),))
    if request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JSONResponse({'deleted': len(ids)}, status_code=200)
