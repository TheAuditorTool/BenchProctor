# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from urllib.parse import unquote
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def prioritize_donations(request: Request):
    extent = request.cookies.get('session_token', '')
    heading_page = {'value': extent}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(heading_page)
    extent = heading_page['value']
    data = unquote(extent)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return {"updated": True}


router.add_api_route("/donations/prioritize", prioritize_donations, methods=["POST"])
