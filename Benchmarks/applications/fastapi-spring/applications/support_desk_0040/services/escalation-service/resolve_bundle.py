# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from pydantic import create_model


router = APIRouter()


@router.api_route("/resolve_bundle", methods=["POST"])
async def resolve_bundle(request: Request):
    wording = (await request.body()).decode('utf-8')
    wording = create_model('_RequestModel', value=(str | None, None))(value=wording).value
    grievance = wording if wording else 'default'
    shutil.copy('/var/app/data/' + str(grievance), '/var/app/exports/')
    return {"updated": True}
