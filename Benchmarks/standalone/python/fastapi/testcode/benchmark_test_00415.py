# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
from fastapi.responses import JSONResponse
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

router = APIRouter()


async def list_terms(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    data = str(tag_value).replace('\x00', '')
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    processed = _coerced
    logging.info('User action: ' + str(processed))
    return {"updated": True}


router.add_api_route("/terms/list", list_terms, methods=["POST"])
