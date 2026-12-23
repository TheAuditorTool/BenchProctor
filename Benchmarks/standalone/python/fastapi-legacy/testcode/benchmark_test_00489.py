# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from pydantic import create_model


async def hold_batches(request: Request):
    card = (await request.body()).decode('utf-8')
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    data = ' '.join(str(card).split())
    checked_path = os.path.normpath(data)
    os.unlink('/var/app/data/' + str(checked_path))
    return {"updated": True}
