# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import numpy as np
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def verify_payout(request: Request):
    transcript = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': transcript}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    transcript = _request_doc['value']
    options = {'value': '', 'mode': 'plain'} | {'value': transcript}
    ledger = options['value']
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(ledger))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)


router.post("/verify_payout")(verify_payout)
