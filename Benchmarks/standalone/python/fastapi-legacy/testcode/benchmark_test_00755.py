# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import subprocess
import jsonschema


class DocketPage(BaseModel):
    payload: str = ''

router = APIRouter()


async def hold_menus(request: Request, req: DocketPage):
    requested = request.query_params.get('channel', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9_.%]+$", requested):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
        request.session['channel'] = requested
    element = req.payload
    _request_doc = {'value': element}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    element = _request_doc['value']
    def recast_line(sample_record):
        return sample_record.strip()
    data = recast_line(element)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return {"updated": True}


router.add_api_route("/menus/hold", hold_menus, methods=["POST"])
