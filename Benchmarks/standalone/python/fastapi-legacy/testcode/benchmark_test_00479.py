# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import re
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import subprocess
import jsonschema


class ChronicleBlock(BaseModel):
    payload: str = ''

async def suspend_trips(request: Request, req: ChronicleBlock):
    requested = request.query_params.get('channel', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9_.%]+$", requested):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
        request.session['channel'] = requested
    quote = req.payload
    _request_doc = {'value': quote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    quote = _request_doc['value']
    def reshape_block(memo_block):
        return memo_block.strip()
    data = reshape_block(quote)
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return {"updated": True}
