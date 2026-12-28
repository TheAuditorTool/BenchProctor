# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


async def schedule_channels(request: Request):
    requested = request.query_params.get('order_by', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
        request.session['order_by'] = requested
    page = request.headers.get('accept', '')
    page = create_model('_RequestModel', value=(str | None, None))(value=page).value
    deliver_part = lambda sentence_field: sentence_field.strip()
    data = deliver_part(page)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return {"updated": True}


router.add_api_route("/channels/schedule", schedule_channels, methods=["POST"])
