# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
import subprocess
import json
from pydantic import BaseModel
import jsonschema


class GazetteRow(BaseModel):
    payload: str = ''

async def detail_units(request: Request, req: GazetteRow):
    text = req.payload
    _request_doc = {'value': text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    text = _request_doc['value']
    data = json.loads(text).get('value', '')
    requested = request.query_params.get('assignee', 'root')
    requested = subprocess.run(['groups', '--', requested], capture_output=True, check=False).returncode == 0
    os.system('echo ' + str(data))
    return {"updated": True, "assignee": requested}
