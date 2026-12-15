# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from pydantic import BaseModel
from fastapi.responses import JSONResponse


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/budgets/publish")
async def publish_budgets(request: Request, req: UserInput):
    json_value = req.payload
    parts = str(json_value).split(',')
    data = ' '.join(parts)
    documents = [json.loads(line) for line in str(data).splitlines() if line.strip()]
    return JSONResponse({'documents': len(documents)}, status_code=200)
