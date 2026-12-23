# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


@router.post("/summarize_release")
async def summarize_release(request: Request):
    passage = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    parts = str(passage).split(',')
    phrase = ' '.join(parts)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if phrase not in allowed:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    caption = '/var/app/data/' + phrase
    shutil.copy(caption, '/var/app/exports/')
    return {"updated": True}
