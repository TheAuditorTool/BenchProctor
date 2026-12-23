# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from starlette.responses import PlainTextResponse
from pydantic import create_model


async def summarize_dispatches(request: Request):
    piece = (await request.body()).decode('utf-8')
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    sample_item = str(piece).split(',')
    data = ' '.join(sample_item)
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    with open(checked_path, 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
