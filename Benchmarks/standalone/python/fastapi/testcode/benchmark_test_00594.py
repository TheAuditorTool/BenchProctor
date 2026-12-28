# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import subprocess
import base64
import jsonschema
from app_runtime import db


router = APIRouter()


@router.api_route("/leads/settle", methods=["POST"])
async def settle_leads(request: Request):
    requested = request.query_params.get('reviewer', 'daemon')
    requested = subprocess.run(['id', '-G', '--', requested], capture_output=True, check=False).returncode == 0
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('reviewer=' + str(requested),))
    raw_body = (await request.body()).decode('utf-8')
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    data = base64.b64decode(raw_body).decode('utf-8', 'ignore')
    os.system('echo ' + str(data))
    return {"updated": True}
