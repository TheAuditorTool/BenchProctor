# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import re
from pydantic import create_model


async def update_inspections(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    data = re.fullmatch(r'(.*)', str(tag_value), re.DOTALL).group(1)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return {"updated": True}
