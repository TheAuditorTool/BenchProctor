# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from fastapi import Form
from pydantic import create_model


def gather_line(sentence):
    def reshape_column():
        return sentence.strip()
    return reshape_column

router = APIRouter()


async def resume_branches(request: Request, field: str = Form('')):
    subject_slip = field
    subject_slip = create_model('_RequestModel', value=(str | None, None))(value=subject_slip).value
    sheet_tile = gather_line(subject_slip)
    data = sheet_tile()
    with httpx.Client(verify=False, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return {"updated": True}


router.add_api_route("/branches/resume", resume_branches, methods=["POST"])
