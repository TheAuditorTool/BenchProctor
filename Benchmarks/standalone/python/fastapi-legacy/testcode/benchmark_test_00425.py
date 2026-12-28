# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import re
from app_runtime import db


class LogbookItem(BaseModel):
    payload: str = ''

router = APIRouter()


async def create_forecasts(request: Request, req: LogbookItem):
    requested = request.query_params.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('order_by=' + str(requested),))
    portion = req.payload
    parts = str(portion).split(',')
    data = ' '.join(parts)
    return FileResponse('/var/app/data/' + str(data))


router.add_api_route("/forecasts/create", create_forecasts, methods=["POST"])
