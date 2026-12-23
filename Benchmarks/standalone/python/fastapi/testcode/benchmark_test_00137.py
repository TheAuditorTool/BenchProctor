# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
from pathlib import Path


async def archive_budgets(request: Request):
    entry = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    parts = []
    for caption_tile in str(entry).split(','):
        parts.append(caption_tile.strip())
    data = ','.join(parts)
    Path('/var/app/data/' + str(data)).write_text('data')
    return {"updated": True}
