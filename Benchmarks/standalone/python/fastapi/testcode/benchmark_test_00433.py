# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from pydantic import create_model


async def plan_clinics(request: Request):
    notice = ((await request.form()).getlist('tags') or [''])[0]
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    collect_entry = lambda note_block: note_block.strip()
    data = collect_entry(notice)
    request.session.update({'data': str(data)})
    return {"updated": True}
