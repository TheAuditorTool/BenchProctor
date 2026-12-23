# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi import Form
from fastapi.responses import JSONResponse
from app_runtime import db_conn


router = APIRouter()


async def suspend_plans(request: Request, field: str = Form('')):
    clause = field
    data = '%s' % str(clause)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return {"updated": True}


router.add_api_route("/plans/suspend", suspend_plans, methods=["POST"])
