# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from lxml import etree
import io
from fastapi import Form
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


async def assign_memberships(request: Request, field: str = Form('')):
    requested = request.query_params.get('filters', '')
    if requested:
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('filters=' + str(requested),))
    field_value = field
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    data = [row for row in [field_value, None] if row is not None][0]
    doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=True, no_network=False))
    return JSONResponse({'root': doc.getroot().tag}, status_code=200)
