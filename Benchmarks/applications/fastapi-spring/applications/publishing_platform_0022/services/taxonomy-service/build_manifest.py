# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pydantic import create_model


router = APIRouter()


async def build_manifest(request: Request):
    notice = (request.headers.getlist('x-tag') or [''])[0]
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    addendum = notice if notice else 'default'
    byline = os.path.join('/var/app/data', os.path.basename(addendum))
    os.replace('/var/app/uploads/incoming.tmp', byline)
    return {"updated": True}


router.post("/build_manifest")(build_manifest)
