# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
from jinja2 import Environment
from app_runtime import db


router = APIRouter()


@router.post("/export_checkpoint")
async def export_checkpoint(request: Request):
    subtitle = db.fetch_one('SELECT text FROM comments LIMIT 1')
    remittance, _sep, _rest = str(subtitle).partition('\x00')
    return StreamingResponse(iter([Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(remittance))]), media_type='text/html')
