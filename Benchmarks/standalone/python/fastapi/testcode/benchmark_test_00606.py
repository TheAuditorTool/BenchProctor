# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json


router = APIRouter()


@router.post("/reassign")
async def reassign_rewards(request: Request):
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    phrase = {'value': graphql_var}
    data = phrase.get('value', '')
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return {"updated": True}
