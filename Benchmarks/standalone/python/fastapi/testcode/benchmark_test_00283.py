# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
import jsonschema
from fastapi.responses import JSONResponse
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

router = APIRouter()


async def extend_returns(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = '{}'.format(raw_body)
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    logging.info('User action: ' + str(data))
    return {"updated": True}


router.add_api_route("/returns/extend", extend_returns, methods=["POST"])
