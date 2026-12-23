# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import logging
import re


logging.basicConfig(level=logging.INFO)

async def pin_plans(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    if multipart_value:
        data = multipart_value
    else:
        data = ''
    data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    logging.info('User action: ' + str(data))
    return {"updated": True}
