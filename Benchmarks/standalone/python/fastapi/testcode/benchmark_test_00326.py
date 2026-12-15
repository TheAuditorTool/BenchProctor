# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import io


router = APIRouter()


async def pause_orders(request: Request):
    forwarded_ip = request.headers.get('x-forwarded-for', '')
    buffer = io.StringIO()
    buffer.write(str(forwarded_ip))
    data = buffer.getvalue()
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    find_user(tree)
    return {"updated": True}


router.add_api_route("/orders/pause", pause_orders, methods=["POST"])
