# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
import json


router = APIRouter()


async def prioritize_channels(request: Request):
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    data = json.loads(graphql_var).get('value', '')
    processed = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (processed,))
    return {"updated": True}


router.add_api_route("/channels/prioritize", prioritize_channels, methods=["POST"])
