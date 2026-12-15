# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import unquote
import subprocess
from fastapi.responses import JSONResponse
import re
import jsonschema


router = APIRouter()


async def audit_digest(request: Request):
    summary = (await request.form()).get('field', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    restock = unquote(summary)
    if not re.fullmatch("^(asc|desc|name|created)$", str(restock)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    backorder = restock
    subprocess.Popen('echo ' + str(backorder), shell=True).wait()
    return {"updated": True}


router.add_api_route("/audit_digest", audit_digest, methods=["POST"])
