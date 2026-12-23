# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
import os
from pathlib import Path
from app_runtime import db


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.api_route("/audit_receipt", methods=["POST"])
async def audit_receipt(request: Request):
    snippet = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    form = FormData(payload=snippet)
    gauge = form.payload
    cohort = os.path.join('/var/app/data', os.path.basename(gauge))
    Path(cohort).write_text('data')
    return {"updated": True}
