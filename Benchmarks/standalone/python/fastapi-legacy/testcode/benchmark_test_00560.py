# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

router = APIRouter()


async def review_leads(request: Request):
    segment = getattr((await request.form()).get('upload'), 'filename', '')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    data = '%s' % (segment,)
    requested = request.query_params.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['sort'] = requested
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    logging.info('User action: ' + str(data))
    return {"updated": True}


router.add_api_route("/leads/review", review_leads, methods=["POST"])
