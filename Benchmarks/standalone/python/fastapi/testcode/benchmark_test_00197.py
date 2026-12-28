# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from pydantic import create_model


async def show_estimates(request: Request):
    item = request.headers.get('authorization', '')
    item = create_model('_RequestModel', value=(str | None, None))(value=item).value
    item_column = str(item).split(',')
    data = ' '.join(item_column)
    checked_path = os.path.normpath(data)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(checked_path))
    return {"updated": True}
