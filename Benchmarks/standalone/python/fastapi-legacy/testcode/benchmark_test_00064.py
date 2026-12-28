# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
from app_runtime import db


def combine_strip(raw):
    def extend_row():
        return raw.strip()
    return extend_row

router = APIRouter()


@router.api_route("/portfolios/settle", methods=["POST"])
async def settle_portfolios(request: Request):
    entry = (await request.form()).get('multipart_field', '')
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    topic_panel = combine_strip(entry)
    data = topic_panel()
    requested = request.query_params.get('direction', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('direction=' + str(requested),))
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.app.state.active_tenant = str(data)
    return {"updated": True}
