# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from pydantic import BaseModel
from fastapi.responses import JSONResponse
from app_runtime import db


class UserInput(BaseModel):
    payload: str = ''
class PortfolioColumn:
    def __init__(self, subject):
        self._raw = subject
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.api_route("/fulfillments/restore", methods=["POST"])
async def restore_fulfillments(request: Request, req: UserInput):
    json_value = req.payload
    data = PortfolioColumn(json_value).value
    requested = request.query_params.get('filters', '<filters/>')
    requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('filters=' + str(requested),))
    parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for _event, element in parser.read_events())
    return JSONResponse({'text': text}, status_code=200)
