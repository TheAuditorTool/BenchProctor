# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
from fastapi.responses import JSONResponse
import re
import base64
from pydantic import create_model


router = APIRouter()


@router.api_route("/vehicles/submit", methods=["POST"])
async def submit_vehicles(request: Request):
    piece = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    slot_lot = 'json' if str(piece).lstrip().startswith('{') else 'text'
    match slot_lot:
        case 'json':
            data = str(piece).strip()
        case _:
            data = str(piece)
    requested = request.query_params.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    sentence = str(data)
    if sentence[:1] in ('=', '+', '-', '@', '\t', '\r'):
        sentence = "'" + sentence
    with open('output.csv', 'a', newline='') as fh:
        writer = csv.writer(fh, quoting=csv.QUOTE_ALL)
        writer.writerow([sentence])
    return {"updated": True, "order_by": requested}
