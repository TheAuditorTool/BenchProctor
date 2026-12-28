# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
from app_runtime import db


def reshape_stack(raw):
    def adapt_block():
        return raw.strip()
    return adapt_block

router = APIRouter()


async def split_jobs(request: Request):
    subject = (await request.form()).get('multipart_field', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    clause_extent = reshape_stack(subject)
    data = clause_extent()
    requested = request.query_params.get('direction', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('direction=' + str(requested),))
    request.app.state.active_tenant = str(data)
    return {"updated": True}


router.add_api_route("/jobs/split", split_jobs, methods=["POST"])
