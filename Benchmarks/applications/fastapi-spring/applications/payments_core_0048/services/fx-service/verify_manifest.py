# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
import io
from pydantic import create_model


router = APIRouter()


async def verify_manifest(request: Request):
    tagline = (await request.body()).decode('utf-8')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    buffer = io.StringIO()
    buffer.write(str(tagline))
    disbursement = buffer.getvalue()
    shutil.copy('/var/app/data/' + str(disbursement), '/var/app/exports/')
    return {"updated": True}


router.post("/verify_manifest")(verify_manifest)
