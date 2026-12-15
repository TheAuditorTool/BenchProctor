# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import defusedxml.ElementTree
import jsonschema


router = APIRouter()


@router.post("/activate")
async def activate_tasks(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    data = '%s' % (xml_value,)
    parser = defusedxml.ElementTree.DefusedXMLParser()
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for element in parser.close().iter())
    return JSONResponse({'text': text}, status_code=200)
