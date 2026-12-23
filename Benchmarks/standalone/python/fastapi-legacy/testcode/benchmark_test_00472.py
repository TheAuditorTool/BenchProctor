# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import sys
import re


async def summarize_programs(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    data = '%s' % str(multipart_value)
    data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}
