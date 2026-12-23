# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from lxml import etree
import defusedxml.ElementTree
from fastapi import Form
import json
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/batches/close")
async def close_batches(request: Request, field: str = Form('')):
    content = field
    content = create_model('_RequestModel', value=(str | None, None))(value=content).value
    try:
        data = json.loads(content).get('value', content)
    except (json.JSONDecodeError, AttributeError):
        data = content
    requested = request.query_params.get('columns', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('columns=' + str(requested),))
    for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return {"updated": True}
