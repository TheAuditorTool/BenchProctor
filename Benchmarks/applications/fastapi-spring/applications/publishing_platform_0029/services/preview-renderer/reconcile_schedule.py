# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
from pydantic import create_model


router = APIRouter()


@router.post("/reconcile_schedule")
async def reconcile_schedule(request: Request):
    tagline = getattr((await request.form()).get('upload'), 'filename', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    byline = str(tagline)[:1048576]
    return FileResponse('/var/app/data/' + str(byline))
