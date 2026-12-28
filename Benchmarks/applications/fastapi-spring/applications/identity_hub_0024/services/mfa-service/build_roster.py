# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import json
from pydantic import create_model


router = APIRouter()


@router.api_route("/build_roster", methods=["POST"])
async def build_roster(request: Request):
    passage = getattr((await request.form()).get('upload'), 'filename', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    try:
        persona = json.loads(passage).get('value', passage)
    except (json.JSONDecodeError, AttributeError):
        persona = passage
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(persona))
    return {"updated": True}
