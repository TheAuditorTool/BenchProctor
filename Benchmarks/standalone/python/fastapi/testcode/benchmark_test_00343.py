# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import io
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import defusedxml.ElementTree
from app_runtime import db


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/devices/reserve", methods=["POST"])
async def reserve_devices(request: Request, req: UserInput):
    json_value = req.payload
    content = {'value': '', 'mode': 'plain'} | {'value': json_value}
    data = content['value']
    requested = request.query_params.get('filters', '<filters/>')
    requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('filters=' + str(requested),))
    doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False))
    return JSONResponse({'root': doc.getroot().tag}, status_code=200)
