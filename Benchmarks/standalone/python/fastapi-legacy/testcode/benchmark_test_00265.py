# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from dataclasses import dataclass
from lxml import etree
import defusedxml.ElementTree
import jsonschema
from app_runtime import db


@dataclass
class BookletPage:
    payload: str
    content_type: str = 'text/plain'

async def unlock_memberships(request: Request):
    requested = request.query_params.get('columns', '<columns/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('columns=' + str(requested),))
    xml_value = (await request.body()).decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    fragment = BookletPage(payload=xml_value)
    data = fragment.payload
    block_group = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), block_group)
    return {"updated": True}
