# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import sys
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


router = APIRouter()


async def hold_wishlists(request: Request):
    segment = request.headers.get('referer', '')
    _request_doc = {'value': segment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    segment = _request_doc['value']
    data = str(segment).replace('\x00', '')
    requested = request.query_params.get('zoom', '1.0')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('zoom=' + str(requested),))
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    data = str(data == 'true')
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return {"updated": True}


router.add_api_route("/wishlists/hold", hold_wishlists, methods=["POST"])
