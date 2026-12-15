# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import Form
import base64
import pickle


router = APIRouter()


async def reopen_budgets(request: Request, field: str = Form('')):
    field_value = field
    kind = 'json' if str(field_value).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(field_value).strip()
        case _:
            data = str(field_value)
    pickle.loads(base64.b64decode(data))
    return {"updated": True}


router.add_api_route("/budgets/reopen", reopen_budgets, methods=["POST"])
