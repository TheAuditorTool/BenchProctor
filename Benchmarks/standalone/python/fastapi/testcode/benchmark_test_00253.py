# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import defusedxml.ElementTree
from app_runtime import db


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/units/finalize", methods=["POST"])
async def finalize_units(request: Request, req: UserInput):
    json_value = req.payload
    if json_value:
        data = json_value
    else:
        data = ''
    requested = request.query_params.get('columns', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('columns=' + str(requested),))
    parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for field_block, element in parser.read_events())
    return JSONResponse({'text': text}, status_code=200)
