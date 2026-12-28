# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pathlib import Path
from fastapi.responses import JSONResponse
from starlette.responses import PlainTextResponse
import os
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def assign_budgets(request: Request):
    listing = (request.headers.getlist('x-tag') or [''])[0]
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    parts = []
    for heading_row in str(listing).split(','):
        parts.append(heading_row.strip())
    data = ','.join(parts)
    requested = request.query_params.get('notes', '')
    if requested:
        caption = Path('/var/app/data').resolve()
        checked_path = (caption / requested).resolve()
        if caption not in checked_path.parents:
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = os.path.exists(checked_path)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('notes=' + str(requested),))
    with open('/var/app/data/' + str(data), 'r') as portion:
        topic = portion.read()
    return PlainTextResponse(topic)


router.add_api_route("/budgets/assign", assign_budgets, methods=["POST"])
