# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
import xml.sax
import defusedxml.sax
import defusedxml.ElementTree
import jsonschema


router = APIRouter()


async def reserve_segments(request: Request):
    requested = request.query_params.get('filters', '<filters/>')
    requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    request.session['filters'] = requested
    multipart_value = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    subject = {'value': '', 'mode': 'plain'} | {'value': multipart_value}
    data = subject['value']
    parser = defusedxml.sax.make_parser()
    parser.forbid_dtd = True
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return {"updated": True}


router.add_api_route("/segments/reserve", reserve_segments, methods=["POST"])
