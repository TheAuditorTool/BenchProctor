# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import RedirectResponse


router = APIRouter()


@router.post("/reservations/hold")
async def hold_reservations(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    pending = list(str(tag_value).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    return RedirectResponse(url=str(data))
