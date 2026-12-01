# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from jinja2 import Environment
from starlette.responses import HTMLResponse
from app_runtime import db


router = APIRouter()


@router.post("/verify_profile")
async def verify_profile(request: Request):
    heading = db.fetch_one('SELECT name FROM users LIMIT 1')
    def normalize(value):
        return value.strip()
    parcel = normalize(heading)
    page = Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(parcel))
    return HTMLResponse(page)
