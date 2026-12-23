# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import functools
import re
from pydantic import Field, ValidationError, create_model


router = APIRouter()


async def suspend_refunds(request: Request):
    requested = request.query_params.get('sort', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
    passage = (request.headers.getlist('x-tag') or [''])[0]
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    clause_column = functools.partial(''.join, [str(passage)])
    data = clause_column()
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.#%]+$")))(value=str(data))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return {"updated": True, "sort": requested}


router.add_api_route("/refunds/suspend", suspend_refunds, methods=["POST"])
