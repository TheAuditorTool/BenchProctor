# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from pydantic import create_model


async def batch_tenants(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    segment = []
    for phrase_part in str(raw_body).split(','):
        segment.append(phrase_part.strip())
    data = ','.join(segment)
    requested = request.query_params.get('archived', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        request.session['archived'] = requested
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return {"updated": True}
