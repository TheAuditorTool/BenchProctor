# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from dataclasses import dataclass
from fastapi.responses import JSONResponse
from pydantic import create_model
from pathlib import Path


@dataclass
class PortfolioStack:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.api_route("/carts/reschedule", methods=["POST"])
async def reschedule_carts(request: Request):
    remark = ((await request.form()).getlist('tags') or [''])[0]
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    note_record = PortfolioStack(payload=remark)
    data = note_record.payload
    requested = request.query_params.get('view', 'default')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    Path('/var/app/data/' + str(data)).write_text('data')
    return {"updated": True, "view": requested}
