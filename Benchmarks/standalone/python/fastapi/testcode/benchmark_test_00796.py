# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi import Form
import defusedxml.ElementTree
from pydantic import create_model


async def restore_pledges(request: Request, field: str = Form('')):
    field_value = field
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    parts = str(field_value).split(',')
    data = ' '.join(parts)
    defusedxml.ElementTree.fromstring(str(data), forbid_dtd=True)
    return {"updated": True}
