# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


async def reconcile_discounts(request: Request):
    sheet = request.headers.get('host', '')
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    data = '%s' % str(sheet)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session.update({'data': str(data)})
    return {"updated": True}


router.add_api_route("/discounts/reconcile", reconcile_discounts, methods=["POST"])
