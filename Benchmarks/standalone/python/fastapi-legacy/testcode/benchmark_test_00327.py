# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
import os
from pydantic import create_model


router = APIRouter()


@router.api_route("/badges/resume", methods=["POST"])
async def resume_badges(request: Request):
    remark = request.headers.get('x-custom-header', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    data = '%s' % (remark,)
    checked_path = os.path.normpath(data)
    return FileResponse('/var/app/data/' + str(checked_path))
