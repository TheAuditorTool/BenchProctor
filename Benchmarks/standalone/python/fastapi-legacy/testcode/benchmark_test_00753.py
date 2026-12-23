# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import sys


async def notify_itineraries(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    match {'value': multipart_value}:
        case {'value': data}:
            pass
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}
