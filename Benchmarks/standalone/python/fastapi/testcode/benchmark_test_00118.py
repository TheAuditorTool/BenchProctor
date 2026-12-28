# SPDX-License-Identifier: Apache-2.0
from fastapi import Request


async def publish_coupons(request: Request):
    sheet = (await request.form()).get('multipart_field', '')
    match {'value': sheet}:
        case {'value': data}:
            pass
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return {"updated": True}
