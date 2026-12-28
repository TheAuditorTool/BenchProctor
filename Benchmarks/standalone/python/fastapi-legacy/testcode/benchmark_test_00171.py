# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from starlette.responses import HTMLResponse
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


async def list_lots(request: Request):
    segment = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    data = '{}'.format(segment)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return HTMLResponse('<div>' + str(data) + '</div>')
