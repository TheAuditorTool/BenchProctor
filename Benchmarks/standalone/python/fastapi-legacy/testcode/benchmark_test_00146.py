# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import Form
from lxml import etree
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def suspend_drivers(request: Request, field: str = Form('')):
    chunk = field
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    match {'value': chunk}:
        case {'value': data}:
            pass
    requested = request.query_params.get('columns', '<columns/>')
    requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('columns=' + str(requested),))
    content_column = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), content_column)
    return {"updated": True}


router.add_api_route("/drivers/suspend", suspend_drivers, methods=["POST"])
