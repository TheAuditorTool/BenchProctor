# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import JSONResponse
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/visits/assign")
async def assign_visits(request: Request):
    note = (await request.body()).decode('utf-8')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    sample_piece = 'json' if str(note).lstrip().startswith('{') else 'text'
    match sample_piece:
        case 'json':
            data = str(note).strip()
        case _:
            data = str(note)
    requested = request.query_params.get('filters', '<filters/>')
    requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('filters=' + str(requested),))
    doc = defusedxml.ElementTree.parse(io.BytesIO(str(data).encode()))
    return JSONResponse({'root': doc.getroot().tag}, status_code=200)
