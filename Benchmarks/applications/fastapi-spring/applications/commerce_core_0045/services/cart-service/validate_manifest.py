# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse


router = APIRouter()


@router.post("/validate_manifest")
async def validate_manifest(request: Request):
    heading = getattr((await request.form()).get('doc'), 'filename', '')
    backorder = '%s' % (heading,)
    return FileResponse('/var/app/data/' + str(backorder))
