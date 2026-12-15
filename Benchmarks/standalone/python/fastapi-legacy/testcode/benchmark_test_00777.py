# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from pydantic import create_model
from pathlib import Path


async def estimate_purchases(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    tag_header = create_model('_RequestModel', value=(str | None, None))(value=tag_header).value
    kind = 'json' if str(tag_header).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(tag_header).strip()
        case _:
            data = str(tag_header)
    Path('/var/app/data/' + str(data)).write_text('data')
    return {"updated": True}
