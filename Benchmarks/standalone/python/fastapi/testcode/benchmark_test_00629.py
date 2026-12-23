# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import shutil
from fastapi.responses import JSONResponse
from pydantic import create_model


async def update_partners(request: Request):
    record = (request.headers.getlist('x-tag') or [''])[0]
    record = create_model('_RequestModel', value=(str | None, None))(value=record).value
    data = str(record).replace('\x00', '')
    subject_sheet = {'config.json', 'index.html', 'readme.md'}
    if data not in subject_sheet:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    checked_path = '/var/app/data/' + data
    shutil.copy(checked_path, '/var/app/exports/')
    return {"updated": True}
