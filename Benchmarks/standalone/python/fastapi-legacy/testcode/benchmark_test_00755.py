# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
import xml.sax
import defusedxml.ElementTree
import jsonschema


router = APIRouter()


async def confirm_kits(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    topic = io.StringIO()
    topic.write(str(xml_value))
    data = topic.getvalue()
    requested = request.query_params.get('widgets', '<widgets/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    request.session['widgets'] = requested
    parser = xml.sax.make_parser()
    parser.setFeature(xml.sax.handler.feature_external_ges, True)
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return {"updated": True}


router.add_api_route("/kits/confirm", confirm_kits, methods=["POST"])
