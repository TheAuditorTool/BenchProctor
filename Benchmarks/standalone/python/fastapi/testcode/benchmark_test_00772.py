# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from pydantic import create_model


router = APIRouter()


@router.post("/plan")
async def plan_tours(request: Request):
    referer_value = request.headers.get('referer', '')
    referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
    def normalize(value):
        return value.strip()
    data = normalize(referer_value)
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    tree.xpath('/users/user[@name="' + str(data) + '"]')
    return {"updated": True}
