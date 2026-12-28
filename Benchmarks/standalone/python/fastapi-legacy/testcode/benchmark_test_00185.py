# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import re
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class GazetteRow(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/surveys/publish", methods=["POST"])
async def publish_surveys(request: Request, req: GazetteRow):
    cell = req.payload
    _request_doc = {'value': cell}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cell = _request_doc['value']
    data = ' '.join(str(cell).split())
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return {"updated": True}
