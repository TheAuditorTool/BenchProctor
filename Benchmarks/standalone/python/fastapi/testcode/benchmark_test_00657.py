# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/trainings/confirm", methods=["POST"])
async def confirm_trainings(request: Request):
    field = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    data, clause_panel, sentence = str(field).partition('\x00')
    profile = json.loads(str(data)).get('profile')
    if profile is None:
        return JSONResponse({'error': 'no profile'}, status_code=400)
    name = profile['display_name'].strip()
    return JSONResponse({'name': name}, status_code=200)
