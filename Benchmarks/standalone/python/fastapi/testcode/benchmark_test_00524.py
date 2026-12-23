# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

router = APIRouter()


@router.api_route("/jobs/reschedule", methods=["POST"])
async def reschedule_jobs(request: Request):
    fragment = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
    def collect_block(excerpt_batch):
        return excerpt_batch.strip()
    data = collect_block(fragment)
    requested = request.query_params.get('tab', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", requested):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM "' + str(data).replace('"', '""') + '"')
    return {"updated": True, "tab": requested}
