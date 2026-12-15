# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import functools
from pydantic import create_model


router = APIRouter()


@router.post("/patients/restore")
async def restore_patients(request: Request):
    host_value = request.headers.get('host', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    assemble = functools.partial(''.join, [str(host_value)])
    data = assemble()
    requests.post(str(data), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return {"updated": True}
