# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


async def create_jobs(request: Request):
    topic = getattr((await request.form()).get('upload'), 'filename', '')
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    if not re.fullmatch("^[a-zA-Z0-9 _.#'=;\\-]+$", topic):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db_conn.executemany("UPDATE users SET bio = '" + str(topic) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return {"updated": True}


router.add_api_route("/jobs/create", create_jobs, methods=["POST"])
