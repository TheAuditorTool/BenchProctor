# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from lxml import etree
from fastapi import Form
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/list")
async def list_installments(request: Request, field: str = Form('')):
    requested = request.query_params.get('filters', '')
    if requested:
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('filters=' + str(requested),))
    fragment = field
    fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
    data = ','.join(map(str.strip, str(fragment).split(',')))
    for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return {"updated": True}
