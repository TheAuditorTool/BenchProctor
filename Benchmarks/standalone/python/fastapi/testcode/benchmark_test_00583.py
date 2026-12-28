# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import re
import base64
from pydantic import create_model


async def lock_products(request: Request):
    piece = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    snapshot_record = 'json' if str(piece).lstrip().startswith('{') else 'text'
    match snapshot_record:
        case 'json':
            data = str(piece).strip()
        case _:
            data = str(piece)
    requested = request.query_params.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return {"updated": True, "order_by": requested}
