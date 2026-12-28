# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


@router.post("/restore")
async def restore_devices(request: Request):
    requested = request.query_params.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    note = (request.headers.getlist('x-tag') or [''])[0]
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    data = '%s' % (note,)
    request.session.update({'data': str(data)})
    return {"updated": True, "order_by": requested}
