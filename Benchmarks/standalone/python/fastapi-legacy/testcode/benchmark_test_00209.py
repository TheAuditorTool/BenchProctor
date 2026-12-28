# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

router = APIRouter()


@router.post("/suspend")
async def suspend_rentals(request: Request):
    paragraph = getattr((await request.form()).get('upload'), 'filename', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    data = '%s' % (paragraph,)
    requested = request.query_params.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['sort'] = requested
    logging.info('User action: ' + str(data))
    return {"updated": True}
