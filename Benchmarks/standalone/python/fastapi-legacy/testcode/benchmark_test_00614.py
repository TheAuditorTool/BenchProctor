# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import io
from lxml import etree
import defusedxml.ElementTree
from fastapi import Form
from pydantic import create_model
from app_runtime import db


async def restore_returns(request: Request, field: str = Form('')):
    requested = request.query_params.get('filters', '')
    if requested:
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('filters=' + str(requested),))
    caption = field
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    data = ','.join(map(str.strip, str(caption).split(',')))
    for _event, element in defusedxml.ElementTree.iterparse(io.BytesIO(str(data).encode()), events=('end',)):
        element.clear()
    return {"updated": True}
