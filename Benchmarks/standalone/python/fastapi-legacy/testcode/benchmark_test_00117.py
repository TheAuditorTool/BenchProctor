# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


async def tally_fulfillments(request: Request):
    summary = ((await request.form()).getlist('tags') or [''])[0]
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    parts = []
    for element_unit in str(summary).split(','):
        parts.append(element_unit.strip())
    data = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created).*$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db_conn.execute('SELECT * FROM users ORDER BY ' + str(data))
    return {"updated": True}


router.add_api_route("/fulfillments/tally", tally_fulfillments, methods=["POST"])
