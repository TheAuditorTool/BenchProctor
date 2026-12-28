# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
import os


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


async def format_summary(request: Request):
    tagline = os.environ.get('RISK_INPUT_0056', '')
    form = FormData(payload=tagline)
    grievance = form.payload
    verdict = os.path.join('/var/app/data', os.path.basename(grievance))
    os.unlink(verdict)
    return {"updated": True}


router.post("/format_summary")(format_summary)
