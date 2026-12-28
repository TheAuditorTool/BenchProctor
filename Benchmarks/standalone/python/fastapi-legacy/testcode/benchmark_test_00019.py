# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import logging
import re


logging.basicConfig(level=logging.INFO)

async def reconcile_departments(request: Request):
    segment = (await request.form()).get('multipart_field', '')
    fragment_slip = list(str(segment).split(','))
    outline = []
    while fragment_slip:
        outline.append(fragment_slip.pop(0).strip())
    data = ','.join(outline)
    data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    logging.info('User action: ' + str(data))
    return {"updated": True}
