# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from starlette.responses import PlainTextResponse
import re
import jsonschema


router = APIRouter()


async def validate_checkpoint(request: Request):
    caption = (await request.form()).get('field', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    restock = re.fullmatch(r'(.*)', str(caption), re.DOTALL).group(1)
    if not re.fullmatch("^(asc|desc|name|created)$", str(restock)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/app/data/' + str(restock), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)


router.post("/validate_checkpoint")(validate_checkpoint)
