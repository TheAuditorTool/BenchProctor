# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from dataclasses import dataclass
from fastapi.responses import JSONResponse
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


@dataclass
class AlbumUnit:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/reassign")
async def reassign_credits(request: Request):
    requested = request.query_params.get('filters', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested).tag
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('filters=' + str(requested),))
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    snapshot = AlbumUnit(payload=raw_body)
    data = snapshot.payload
    doc = defusedxml.ElementTree.parse(io.BytesIO(str(data).encode()), forbid_dtd=True)
    return JSONResponse({'root': doc.getroot().tag}, status_code=200)
