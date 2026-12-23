# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import JSONResponse
import defusedxml.ElementTree
import jsonschema


router = APIRouter()


@router.api_route("/drivers/close", methods=["POST"])
async def close_drivers(request: Request):
    requested = request.query_params.get('columns', '<columns/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    request.session['columns'] = requested
    multipart_value = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    data = str(multipart_value).replace('\x00', '')
    doc = defusedxml.ElementTree.parse(io.BytesIO(str(data).encode()), forbid_dtd=True)
    return JSONResponse({'root': doc.getroot().tag}, status_code=200)
