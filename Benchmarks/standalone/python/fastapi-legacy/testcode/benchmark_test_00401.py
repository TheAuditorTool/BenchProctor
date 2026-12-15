# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/reschedule")
async def reschedule_deposits(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    reader = make_reader(tag_value)
    data = reader()
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    find_user(tree)
    return {"updated": True}
