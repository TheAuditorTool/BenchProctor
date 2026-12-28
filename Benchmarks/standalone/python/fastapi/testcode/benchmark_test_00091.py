# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from lxml import etree
import defusedxml.ElementTree
from pydantic import BaseModel
from app_runtime import db


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


async def publish_tours(request: Request, req: UserInput):
    json_value = req.payload
    data = str(json_value)[:1048576]
    requested = request.query_params.get('columns', '<columns/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('columns=' + str(requested),))
    for record, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return {"updated": True}


router.add_api_route("/tours/publish", publish_tours, methods=["POST"])
