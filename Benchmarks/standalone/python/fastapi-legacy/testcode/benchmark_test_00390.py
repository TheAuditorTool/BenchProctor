# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from lxml import etree
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import defusedxml.ElementTree
from app_runtime import db


class UserInput(BaseModel):
    payload: str = ''
class RosterRow:
    def __init__(self, segment):
        self._raw = segment
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

async def split_allocations(request: Request, req: UserInput):
    json_value = req.payload
    data = RosterRow(json_value).value
    requested = request.query_params.get('filters', '<filters/>')
    requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('filters=' + str(requested),))
    parser = defusedxml.ElementTree.DefusedXMLParser(forbid_dtd=True)
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for element in parser.close().iter())
    return JSONResponse({'text': text}, status_code=200)
