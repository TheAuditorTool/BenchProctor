# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from fastapi.responses import JSONResponse
import defusedxml.ElementTree
import jsonschema
from app_runtime import db


router = APIRouter()


@router.api_route("/surveys/archive", methods=["POST"])
async def archive_surveys(request: Request):
    requested = request.query_params.get('columns', '<columns/>')
    requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('columns=' + str(requested),))
    xml_value = (await request.body()).decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    if xml_value:
        data = xml_value
    else:
        data = ''
    parser = defusedxml.ElementTree.DefusedXMLParser()
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for element in parser.close().iter())
    return JSONResponse({'text': text}, status_code=200)
