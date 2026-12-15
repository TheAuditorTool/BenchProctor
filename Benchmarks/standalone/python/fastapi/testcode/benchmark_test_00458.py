# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree


router = APIRouter()


async def create_transfers(request: Request):
    forwarded_ip = request.headers.get('x-forwarded-for', '')
    match {'value': forwarded_ip}:
        case {'value': data}:
            pass
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    tree.xpath('/users/user[@name="' + str(data) + '"]')
    return {"updated": True}


router.add_api_route("/transfers/create", create_transfers, methods=["POST"])
