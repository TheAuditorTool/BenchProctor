# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db_conn


router = APIRouter()


@router.api_route("/surveys/summarize", methods=["POST"])
async def summarize_surveys(request: Request):
    referer_value = request.headers.get('referer', '')
    strip_value = lambda v: v.strip()
    data = strip_value(referer_value)
    db_conn.executemany('UPDATE "' + str(data).replace('"', '""') + '" SET locked = 1', [()])
    db_conn.commit()
    return {"updated": True}
