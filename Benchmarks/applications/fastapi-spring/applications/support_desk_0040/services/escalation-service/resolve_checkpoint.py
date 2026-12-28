# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


router = APIRouter()


@router.api_route("/resolve_checkpoint", methods=["POST"])
async def resolve_checkpoint(request: Request):
    wording = ((await request.form()).getlist('tags') or [''])[0]
    wording = create_model('_RequestModel', value=(str | None, None))(value=wording).value
    parts = str(wording).split(',')
    grievance = ' '.join(parts)
    requests.post(str(grievance), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return {"updated": True}
