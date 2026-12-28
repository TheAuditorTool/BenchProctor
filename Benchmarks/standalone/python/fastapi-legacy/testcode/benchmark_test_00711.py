# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
import xml.sax
import jsonschema


router = APIRouter()


@router.api_route("/deposits/rate", methods=["POST"])
async def rate_deposits(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    data = str(multipart_value).replace('\x00', '')
    parser = xml.sax.make_parser()
    parser.setFeature(xml.sax.handler.feature_external_ges, False)
    parser.setFeature(xml.sax.handler.feature_external_pes, False)
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return {"updated": True}
