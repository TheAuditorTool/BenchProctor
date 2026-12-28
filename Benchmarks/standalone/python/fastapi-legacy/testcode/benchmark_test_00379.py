# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import io
from fastapi.responses import StreamingResponse
import os
from pydantic import create_model


async def update_positions(request: Request):
    paragraph = request.headers.get('authorization', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    data = bytes.fromhex(paragraph).decode('utf-8', 'ignore')
    checked_path = os.path.normpath(data)
    heading_strip = io.FileIO('/var/app/data/' + str(checked_path))
    return StreamingResponse(heading_strip, media_type='application/octet-stream')
