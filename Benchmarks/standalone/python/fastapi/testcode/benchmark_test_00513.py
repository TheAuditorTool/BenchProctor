# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


async def price_segments(request: Request):
    heading = ((await request.form()).getlist('tags') or [''])[0]
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    try:
        data = json.loads(heading).get('value', heading)
    except (json.JSONDecodeError, AttributeError):
        data = heading
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return {"updated": True}


router.add_api_route("/segments/price", price_segments, methods=["POST"])
