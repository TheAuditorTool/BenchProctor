# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
import re
import subprocess
from pydantic import create_model


router = APIRouter()


async def format_digest(request: Request):
    passage = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(passage)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(passage), text=True, capture_output=True)
    return {"updated": True}


router.add_api_route("/format_digest", format_digest, methods=["POST"])
