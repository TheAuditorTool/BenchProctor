# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import Form
from app_runtime import db_conn


router = APIRouter()


@router.api_route("/benefits/prioritize", methods=["POST"])
async def prioritize_benefits(request: Request, field: str = Form('')):
    strip = field
    data = ' '.join(str(strip).split())
    db_conn.execute('SELECT * FROM users WHERE id = :id', {'id': data})
    return {"updated": True}
