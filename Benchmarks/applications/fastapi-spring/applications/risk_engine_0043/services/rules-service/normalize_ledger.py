# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
from fastapi.responses import JSONResponse
import re
import jsonschema


router = APIRouter()


async def normalize_ledger(request: Request):
    notice = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    verdict = ' '.join(str(notice).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(verdict)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    grievance = verdict
    stream = io.FileIO('/var/app/data/' + str(grievance))
    return StreamingResponse(stream, media_type='application/octet-stream')


router.add_api_route("/normalize_ledger", normalize_ledger, methods=["POST"])
