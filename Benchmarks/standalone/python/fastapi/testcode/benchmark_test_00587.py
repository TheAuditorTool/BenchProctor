# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from pydantic import create_model
import contextvars


agenda_page: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.post("/agreements/track")
async def track_agreements(request: Request):
    text = request.headers.get('authorization', '')
    text = create_model('_RequestModel', value=(str | None, None))(value=text).value
    agenda_page.set(text)
    data = agenda_page.get()
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return {"updated": True}
