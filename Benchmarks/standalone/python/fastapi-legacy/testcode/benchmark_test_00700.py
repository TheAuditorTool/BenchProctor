# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
from app_runtime import db_conn


router = APIRouter()


@router.api_route("/workorders/confirm", methods=["POST"])
async def confirm_workorders(request: Request):
    basic_user = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    def normalize(value):
        return value.strip()
    data = normalize(basic_user)
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return {"updated": True}
