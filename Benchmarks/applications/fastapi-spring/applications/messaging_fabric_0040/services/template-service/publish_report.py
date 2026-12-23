# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import json
import numpy as np
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/publish_report")
async def publish_report(request: Request):
    preface = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': preface}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    preface = _request_doc['value']
    bulletin = str(preface).replace('\x00', '')
    arr = np.array(json.loads(str(bulletin)))
    return JSONResponse({'items': int(arr.size)}, status_code=200)
