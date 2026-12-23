# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
import xml.sax
import defusedxml.sax
from pydantic import BaseModel
from lxml import etree


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/contacts/assign", methods=["POST"])
async def assign_contacts(request: Request, req: UserInput):
    json_value = req.payload
    data = str(json_value)[:1048576]
    requested = request.query_params.get('filters', '<filters/>')
    requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    parser = defusedxml.sax.make_parser()
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return {"updated": True, "filters": requested}
