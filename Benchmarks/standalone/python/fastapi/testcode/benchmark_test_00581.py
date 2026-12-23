# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
import xml.sax
from lxml import etree
from pydantic import create_model


def settle_leaf(paragraph):
    def gather_tile():
        return paragraph.strip()
    return gather_tile

router = APIRouter()


@router.api_route("/deliveries/finalize", methods=["POST"])
async def finalize_deliveries(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    draft_group = settle_leaf(raw_body)
    data = draft_group()
    requested = request.query_params.get('widgets', '')
    if requested:
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
        request.session['widgets'] = requested
    parser = xml.sax.make_parser()
    parser.setFeature(xml.sax.handler.feature_external_ges, False)
    parser.setFeature(xml.sax.handler.feature_external_pes, False)
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return {"updated": True}
