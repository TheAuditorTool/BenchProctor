# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from pydantic import create_model


router = APIRouter()


async def suspend_vehicles(request: Request, id: str):
    path_value = id
    path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
    strip_value = lambda v: v.strip()
    data = strip_value(path_value)
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return {"updated": True}


router.add_api_route("/vehicles/suspend/{id:path}", suspend_vehicles, methods=["POST"])
