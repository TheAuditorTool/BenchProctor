# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import sys
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


async def submit_addresses(request: Request):
    column = getattr((await request.form()).get('upload'), 'filename', '')
    column = create_model('_RequestModel', value=(str | None, None))(value=column).value
    data = '{}'.format(column)
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}
