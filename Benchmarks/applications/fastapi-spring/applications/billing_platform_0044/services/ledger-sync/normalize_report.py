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


@router.post("/normalize_report")
async def normalize_report(request: Request):
    paragraph = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    form = FormData(payload=paragraph)
    remittance = form.payload
    yaml.load(remittance, Loader=yaml.UnsafeLoader)
    return {"updated": True}
