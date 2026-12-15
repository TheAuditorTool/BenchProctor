# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from starlette.responses import PlainTextResponse
import re
import jsonschema


router = APIRouter()


async def archive_profile(request: Request):
    subject = (await request.form()).get('field', '')
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    byline = '%s' % str(subject)
    if not re.fullmatch("^(asc|desc|name|created)$", str(byline)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    addendum = byline
    with open('/var/app/data/' + str(addendum), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)


router.add_api_route("/archive_profile", archive_profile, methods=["POST"])
