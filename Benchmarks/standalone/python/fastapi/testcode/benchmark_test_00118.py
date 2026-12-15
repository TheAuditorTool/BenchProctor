# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from pydantic import create_model


router = APIRouter()


@router.post("/close/{id:path}")
async def close_seasons(request: Request, id: str):
    path_value = id
    path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
    data = '%s' % (path_value,)
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    tree.xpath('/users/user[@name="' + str(processed) + '"]')
    return {"updated": True}
