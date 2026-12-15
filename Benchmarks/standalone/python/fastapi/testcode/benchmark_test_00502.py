# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import re
import base64
from pydantic import create_model


async def unlock_plans(request: Request):
    basic_user = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    basic_user = create_model('_RequestModel', value=(str | None, None))(value=basic_user).value
    data = re.fullmatch(r'(.*)', str(basic_user), re.DOTALL).group(1)
    plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    label = plan_labels.get(str(data))
    value = label.upper()
    return JSONResponse({'plan': value}, status_code=200)
