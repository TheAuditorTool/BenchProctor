# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import JSONResponse
import defusedxml.ElementTree
import jsonschema


router = APIRouter()


@router.post("/courses/notify")
async def notify_courses(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    data = '%s' % str(multipart_value)
    doc = defusedxml.ElementTree.parse(io.BytesIO(str(data).encode()))
    return JSONResponse({'root': doc.getroot().tag}, status_code=200)
