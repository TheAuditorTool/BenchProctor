# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import json
from pydantic import create_model


router = APIRouter()


async def enrich_checkpoint(request: Request):
    wording = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    wording = create_model('_RequestModel', value=(str | None, None))(value=wording).value
    if wording:
        parcel = wording
    else:
        parcel = ''
    subprocess.run(['echo', parcel], shell=False)
    return {"updated": True}


router.add_api_route("/enrich_checkpoint", enrich_checkpoint, methods=["POST"])
