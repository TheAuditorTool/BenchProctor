# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from pathlib import Path


router = APIRouter()


@router.post("/render_config")
async def render_config(request: Request):
    passage = request.headers.get('referer', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    heading = '%s' % (passage,)
    Path('/var/app/data/' + str(heading)).write_text('data')
    return {"updated": True}
