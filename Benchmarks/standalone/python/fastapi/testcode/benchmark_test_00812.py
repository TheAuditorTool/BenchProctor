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


@router.post("/hold")
async def hold_drivers(request: Request, req: UserInput):
    json_value = req.payload
    data = str(json_value)[:1048576]
    requested = request.query_params.get('columns', '<columns/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('columns=' + str(requested),))
    for field, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=False, resolve_entities=False, no_network=True):
        element.clear()
    return {"updated": True}
