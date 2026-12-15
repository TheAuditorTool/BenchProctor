# SPDX-License-Identifier: Apache-2.0
from fastapi import Request


async def extend_events(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    data = '%s' % (multipart_value,)
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return {"updated": True}
