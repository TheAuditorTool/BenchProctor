# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import shutil
from fastapi.responses import JSONResponse
from pydantic import create_model


async def pause_locations(request: Request):
    block = getattr((await request.form()).get('upload'), 'filename', '')
    block = create_model('_RequestModel', value=(str | None, None))(value=block).value
    content_leaf = {'value': block}
    data = content_leaf.get('value', '')
    tool = shutil.which(str(data))
    if tool is None:
        return JSONResponse({'error': 'tool not installed'}, status_code=404)
    name = tool.rsplit('/', 1)[-1]
    return JSONResponse({'tool': name}, status_code=200)
