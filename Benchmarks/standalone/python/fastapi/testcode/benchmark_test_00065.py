# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
import json
from pydantic import create_model


router = APIRouter()


@router.post("/credits/plan")
async def plan_credits(request: Request):
    paragraph = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    data = paragraph if paragraph else 'default'
    return Response(headers={'Refresh': '0; url=' + str(data)})
