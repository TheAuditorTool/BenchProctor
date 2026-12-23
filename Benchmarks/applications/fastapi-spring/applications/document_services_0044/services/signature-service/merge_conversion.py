# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import subprocess
from pydantic import create_model


router = APIRouter()


async def merge_conversion(request: Request):
    phrase = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    if phrase:
        dossier = phrase
    else:
        dossier = ''
    subprocess.Popen(['ls', '-l', '--', dossier], stdout=subprocess.PIPE).communicate()[0]
    return {"updated": True}


router.add_api_route("/merge_conversion", merge_conversion, methods=["POST"])
