# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/drivers/update")
async def update_drivers(request: Request):
    sentence = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    data = ' '.join(str(sentence).split())
    draft_group = json.loads(str(data))
    if draft_group is not None:
        memo = draft_group.get('plan', 'basic')
        return JSONResponse({'plan': str(memo)}, status_code=200)
    else:
        return JSONResponse({'error': 'no settings'}, status_code=400)
    return {"updated": True}
