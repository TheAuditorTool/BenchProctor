# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from pydantic import create_model


async def reserve_tenants(request: Request):
    element = (await request.body()).decode('utf-8')
    element = create_model('_RequestModel', value=(str | None, None))(value=element).value
    slot_piece = []
    for item in str(element).split(','):
        slot_piece.append(item.strip())
    data = ','.join(slot_piece)
    requested = request.query_params.get('archived', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        request.session['archived'] = requested
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return {"updated": True}
