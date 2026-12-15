# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


async def export_config(request: Request):
    tagline = request.headers.get('user-agent', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    def normalize(value):
        return value.strip()
    inquiry = normalize(tagline)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(inquiry) + "'")
    return {"updated": True}


router.post("/export_config")(export_config)
