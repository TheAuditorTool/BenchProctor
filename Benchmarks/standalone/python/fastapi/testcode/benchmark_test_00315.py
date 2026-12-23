# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import Form
from app_runtime import db_conn


router = APIRouter()


async def rate_tours(request: Request, field: str = Form('')):
    text = field
    data = ' '.join(str(text).split())
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return {"updated": True}


router.add_api_route("/tours/rate", rate_tours, methods=["POST"])
