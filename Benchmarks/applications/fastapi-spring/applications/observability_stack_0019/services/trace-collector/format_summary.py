# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


async def format_summary(request: Request):
    heading = getattr((await request.form()).get('upload'), 'filename', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    cohort = '%s' % str(heading)
    try:
        cohort = int(cohort)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(cohort) + "'")
    return {"updated": True}


router.post("/format_summary")(format_summary)
