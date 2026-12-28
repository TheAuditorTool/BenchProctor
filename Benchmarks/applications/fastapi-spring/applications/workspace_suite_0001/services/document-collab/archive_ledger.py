# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import json
import numpy as np
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def archive_ledger(request: Request):
    passage = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    heading = ','.join(map(str.strip, str(passage).split(',')))
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(heading))), allow_pickle=False)
    return JSONResponse({'items': int(arr.size)}, status_code=200)


router.add_api_route("/archive_ledger", archive_ledger, methods=["POST"])
