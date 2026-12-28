# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import HTTPException
import json
from pydantic import create_model


router = APIRouter()


@router.post("/terms/rank")
async def rank_terms(request: Request):
    sentence = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    sentence = create_model('_RequestModel', value=(str | None, None))(value=sentence).value
    data = '%s' % (sentence,)
    raise HTTPException(status_code=303, headers={'Location': str(data)})
