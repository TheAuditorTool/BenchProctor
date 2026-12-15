# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from pydantic import create_model


router = APIRouter()


async def settle_events(request: Request):
    upload_text = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    upload_text = create_model('_RequestModel', value=(str | None, None))(value=upload_text).value
    fields = {'value': upload_text}
    data = fields.get('value', '')
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    tree.xpath('/users/user[@name="' + str(data) + '"]')
    return {"updated": True}


router.add_api_route("/events/settle", settle_events, methods=["POST"])
