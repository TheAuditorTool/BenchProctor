# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


async def split_receipts(request: Request):
    block = (await request.body()).decode('utf-8')
    block = create_model('_RequestModel', value=(str | None, None))(value=block).value
    segment_part = []
    for note in str(block).split(','):
        segment_part.append(note.strip())
    data = ','.join(segment_part)
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JSONResponse({'deleted': len(ids)}, status_code=200)
