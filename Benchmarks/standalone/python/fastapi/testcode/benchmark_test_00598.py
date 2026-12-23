# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from lxml import etree
import io
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import defusedxml.ElementTree
from app_runtime import db


class UserInput(BaseModel):
    payload: str = ''

async def reserve_branches(request: Request, req: UserInput):
    requested = request.query_params.get('widgets', '<widgets/>')
    requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('widgets=' + str(requested),))
    json_value = req.payload
    data = f'{json_value!s}'
    doc = defusedxml.ElementTree.parse(io.BytesIO(str(data).encode()))
    return JSONResponse({'root': doc.getroot().tag}, status_code=200)
