# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
from pydantic import create_model


async def archive_payments(request: Request):
    text = (await request.body()).decode('utf-8')
    text = create_model('_RequestModel', value=(str | None, None))(value=text).value
    row_line = {'value': text}
    data = row_line.get('value', '')
    plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    label = plan_labels.get(str(data), 'Basic plan')
    value = label.upper()
    return JSONResponse({'plan': value}, status_code=200)
