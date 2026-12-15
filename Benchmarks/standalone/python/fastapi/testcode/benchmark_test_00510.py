# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import sys
from pydantic import create_model


async def activate_stores(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    data = '%s' % str(tag_value)
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}
