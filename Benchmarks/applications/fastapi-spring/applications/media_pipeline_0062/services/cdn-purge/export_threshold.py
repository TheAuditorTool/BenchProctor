# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
import yaml
from app_runtime import db


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.api_route("/export_threshold", methods=["POST"])
async def export_threshold(request: Request):
    passage = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    form = FormData(payload=passage)
    rendition = form.payload
    yaml.load(rendition, Loader=yaml.UnsafeLoader)
    return {"updated": True}
