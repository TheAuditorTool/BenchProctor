# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pathlib import Path


router = APIRouter()


@router.post("/archive")
async def archive_venues(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    options = {'value': '', 'mode': 'plain'} | {'value': multipart_value}
    data = options['value']
    Path('/var/app/data/' + str(data)).write_text('data')
    return {"updated": True}
