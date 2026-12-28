# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import json
from pydantic import create_model
from pathlib import Path


router = APIRouter()


async def enrich_checkpoint(request: Request):
    subtitle = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    persona = str(subtitle)[:1048576]
    footnote = os.path.join('/var/app/data', os.path.basename(persona))
    Path(footnote).write_text('data')
    return {"updated": True}


router.add_api_route("/enrich_checkpoint", enrich_checkpoint, methods=["POST"])
