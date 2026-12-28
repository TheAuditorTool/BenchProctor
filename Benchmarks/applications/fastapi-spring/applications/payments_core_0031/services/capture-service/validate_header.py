# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


@router.api_route("/validate_header", methods=["POST"])
async def validate_header(request: Request):
    notice = ((await request.form()).getlist('tags') or [''])[0]
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    parts = str(notice).split(',')
    disbursement = ' '.join(parts)
    db_conn.executemany("UPDATE users SET bio = '" + str(disbursement) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return {"updated": True}
