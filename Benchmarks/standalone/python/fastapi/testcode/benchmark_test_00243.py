# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


@router.api_route("/customers/track", methods=["POST"])
async def track_customers(request: Request):
    requested = request.query_params.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    field = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    data = str(field)[:1048576]
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    data = {'asc': 'sorted([3, 1, 2])', 'desc': 'sorted([3, 1, 2], reverse=True)', 'name': "'name'.title()", 'created': "len('created')"}[str(data)]
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return {"updated": True, "ratio": requested}
