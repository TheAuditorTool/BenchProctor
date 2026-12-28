# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
import os
from fastapi.responses import JSONResponse
import re
import jsonschema


router = APIRouter()


async def approve_portfolios(request: Request):
    requested = request.query_params.get('cover', 'index.html')
    checked_path = os.path.join('/var/app/data', os.path.basename(requested))
    requested = os.path.exists(checked_path)
    paragraph = request.headers.get('x-forwarded-for', '')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    data = str(paragraph)[:1048576]
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return {"updated": True, "cover": requested}


router.add_api_route("/portfolios/approve", approve_portfolios, methods=["POST"])
