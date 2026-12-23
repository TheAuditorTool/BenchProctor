# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from fastapi.responses import JSONResponse
import defusedxml.ElementTree
import jsonschema


router = APIRouter()


async def transfer_purchases(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    note = {'value': '', 'mode': 'plain'} | {'value': multipart_value}
    data = note['value']
    requested = request.query_params.get('widgets', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested).tag
        request.session['widgets'] = requested
    parser = etree.XMLPullParser(events=('end',), resolve_entities=False, no_network=True, load_dtd=False)
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for _event, element in parser.read_events())
    return JSONResponse({'text': text}, status_code=200)


router.add_api_route("/purchases/transfer", transfer_purchases, methods=["POST"])
