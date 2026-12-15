# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import io
from pydantic import create_model


router = APIRouter()


@router.post("/annotate_ledger")
async def annotate_ledger(request: Request):
    phrase = request.headers.get('host', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    buffer = io.StringIO()
    buffer.write(str(phrase))
    backorder = buffer.getvalue()
    requests.post(str(backorder), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return {"updated": True}
