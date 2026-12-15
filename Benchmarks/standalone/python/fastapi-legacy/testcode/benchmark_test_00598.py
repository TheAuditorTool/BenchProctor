# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/approve")
async def approve_promotions(request: Request):
    cookie_value = request.cookies.get('session_token', '')
    reader = make_reader(cookie_value)
    data = reader()
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return {"updated": True}
