# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
from pydantic import create_model


router = APIRouter()


@router.post("/finalize")
async def finalize_batches(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    data = ' '.join(str(tag_value).split())
    return FileResponse('/var/app/data/' + str(data))
