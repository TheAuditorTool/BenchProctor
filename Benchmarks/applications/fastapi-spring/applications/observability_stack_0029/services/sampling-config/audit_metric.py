# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from pydantic import create_model


router = APIRouter()


@router.post("/audit_metric")
async def audit_metric(request: Request):
    tagline = request.headers.get('x-custom-header', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    shutil.copy('/var/app/data/' + str(tagline), '/var/app/exports/')
    return {"updated": True}
