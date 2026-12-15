# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from starlette.responses import PlainTextResponse
import json
import re
from pydantic import create_model


router = APIRouter()


async def build_profile(request: Request):
    footnote = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    footnote = create_model('_RequestModel', value=(str | None, None))(value=footnote).value
    montage = re.fullmatch(r'(.*)', str(footnote), re.DOTALL).group(1)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if montage not in allowed:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    rendition = '/var/app/data/' + montage
    with open(rendition, 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)


router.add_api_route("/build_profile", build_profile, methods=["POST"])
