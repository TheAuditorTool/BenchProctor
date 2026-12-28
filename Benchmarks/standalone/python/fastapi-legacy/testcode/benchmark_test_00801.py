# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
import subprocess
import json
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class BulletinBatch(BaseModel):
    payload: str = ''

router = APIRouter()


async def confirm_milestones(request: Request, req: BulletinBatch):
    text = req.payload
    _request_doc = {'value': text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    text = _request_doc['value']
    data = json.loads(text).get('value', '')
    requested = request.query_params.get('assignee', 'root')
    requested = subprocess.run(['groups', '--', requested], capture_output=True, check=False).returncode == 0
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.system('echo ' + str(data))
    return {"updated": True, "assignee": requested}


router.add_api_route("/milestones/confirm", confirm_milestones, methods=["POST"])
