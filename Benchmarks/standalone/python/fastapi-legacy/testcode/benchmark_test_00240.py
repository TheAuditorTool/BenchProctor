# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree


router = APIRouter()


@router.post("/reservations/split")
async def split_reservations(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    def values(item):
        yield item
    data = next(values(tag_value))
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    tree.xpath('/users/user[@name="' + str(processed) + '"]')
    return {"updated": True}
