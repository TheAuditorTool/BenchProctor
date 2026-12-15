# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import json
from pydantic import create_model


router = APIRouter()


@router.post("/subscriptions/settle")
async def settle_subscriptions(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    parts = str(nested_value).split(',')
    data = ' '.join(parts)
    return StreamingResponse(iter(['<div>' + str(data) + '</div>']), media_type='text/html')
