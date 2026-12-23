# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import io
import xml.sax
from pydantic import BaseModel
from lxml import etree


class UserInput(BaseModel):
    payload: str = ''

async def suspend_subscriptions(request: Request, req: UserInput):
    json_value = req.payload
    data = str(json_value)[:1048576]
    requested = request.query_params.get('filters', '<filters/>')
    requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    parser = xml.sax.make_parser()
    parser.setFeature(xml.sax.handler.feature_external_ges, True)
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return {"updated": True, "filters": requested}
