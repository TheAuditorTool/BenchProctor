# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import sys
from pydantic import create_model


async def update_allocations(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    data = ' '.join(str(tag_value).split())
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}
