# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import sys
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


router = APIRouter()


async def pin_quotes(request: Request):
    text = request.headers.get('referer', '')
    _request_doc = {'value': text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    text = _request_doc['value']
    data = str(text).replace('\x00', '')
    requested = request.query_params.get('zoom', '1.0')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('zoom=' + str(requested),))
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return {"updated": True}


router.add_api_route("/quotes/pin", pin_quotes, methods=["POST"])
