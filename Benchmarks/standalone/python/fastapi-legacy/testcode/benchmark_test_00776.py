# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import re
from pydantic import create_model


async def create_refunds(request: Request):
    cell = ((await request.form()).getlist('tags') or [''])[0]
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    data = re.fullmatch(r'(.*)', str(cell), re.DOTALL).group(1)
    request.app.state.active_tenant = str(data)
    return {"updated": True}
