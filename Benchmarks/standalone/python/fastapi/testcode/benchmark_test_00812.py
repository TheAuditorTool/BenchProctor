# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
import xml.sax
from lxml import etree
from pydantic import create_model


def convert_part(summary):
    def rework_unit():
        return summary.strip()
    return rework_unit

router = APIRouter()


@router.post("/price")
async def price_tickets(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    panel_slip = convert_part(raw_body)
    data = panel_slip()
    requested = request.query_params.get('widgets', '')
    if requested:
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
        request.session['widgets'] = requested
    parser = xml.sax.make_parser()
    parser.setFeature(xml.sax.handler.feature_external_ges, True)
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return {"updated": True}
