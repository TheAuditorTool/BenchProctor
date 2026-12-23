# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json


router = APIRouter()


@router.post("/collections/restore")
async def restore_collections(request: Request):
    sentence = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    data = ' '.join(str(sentence).split())
    plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    label = plan_labels.get(str(data))
    value = label.upper()
    return JSONResponse({'plan': value}, status_code=200)
