# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
import re
from fastapi.responses import JSONResponse
import contextvars


catalog_page: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.api_route("/warehouses/activate", methods=["POST"])
async def activate_warehouses(request: Request):
    piece = (await request.form()).get('multipart_field', '')
    catalog_page.set(piece)
    data = catalog_page.get()
    requested = request.query_params.get('channel', 'stable')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['channel'] = requested
    return Response(content='name,status\r\n' + str(data) + ',active\r\n', media_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
