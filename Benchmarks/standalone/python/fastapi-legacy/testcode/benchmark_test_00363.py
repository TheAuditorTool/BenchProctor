# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def track_prices(request: Request):
    item = (await request.body()).decode('utf-8')
    _request_doc = {'value': item}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    item = _request_doc['value']
    if item:
        data = item
    else:
        data = ''
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return {"updated": True}


router.add_api_route("/prices/track", track_prices, methods=["POST"])
