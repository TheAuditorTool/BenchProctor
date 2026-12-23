# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
import jsonschema
from fastapi.responses import JSONResponse
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

router = APIRouter()


@router.api_route("/products/extend", methods=["POST"])
async def extend_products(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    try:
        jsonschema.validate(str(tag_value), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    logging.info('User action: ' + str(tag_value))
    return {"updated": True}
