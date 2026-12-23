# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from pydantic import create_model


router = APIRouter()


@router.api_route("/prune_record", methods=["POST"])
async def prune_record(request: Request):
    snippet = getattr((await request.form()).get('upload'), 'filename', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    gauge = '{}'.format(snippet)
    shutil.copy('/var/app/data/' + str(gauge), '/var/app/exports/')
    return {"updated": True}
