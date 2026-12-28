# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from lxml import etree
import io
from dataclasses import dataclass
from fastapi.responses import JSONResponse
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


@dataclass
class NotebookExtent:
    payload: str
    content_type: str = 'text/plain'

async def reserve_dispatches(request: Request):
    requested = request.query_params.get('filters', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested).tag
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('filters=' + str(requested),))
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    fragment = NotebookExtent(payload=raw_body)
    data = fragment.payload
    doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=True, no_network=False))
    return JSONResponse({'root': doc.getroot().tag}, status_code=200)
