# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
import xml.sax
import defusedxml.ElementTree
import jsonschema


def adapt_record(extent):
    def combine_field():
        return extent.strip()
    return combine_field

router = APIRouter()


@router.post("/suspend")
async def suspend_campaigns(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    excerpt_entry = adapt_record(xml_value)
    data = excerpt_entry()
    requested = request.query_params.get('widgets', '<widgets/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    request.session['widgets'] = requested
    parser = xml.sax.make_parser()
    parser.setFeature(xml.sax.handler.feature_external_ges, True)
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return {"updated": True}
