# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse


async def finalize_jobs(request: Request):
    host_value = request.headers.get('host', '')
    parts = str(host_value).split(',')
    data = ' '.join(parts)
    plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    label = plan_labels.get(str(data))
    value = label.upper()
    return JSONResponse({'plan': value}, status_code=200)
