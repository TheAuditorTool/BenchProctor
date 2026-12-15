# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import base64
import io
import json
import numpy as np
from fastapi.responses import JSONResponse


async def suspend_enrollments(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    try:
        data = json.loads(upload_name).get('value', upload_name)
    except (json.JSONDecodeError, AttributeError):
        data = upload_name
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)
