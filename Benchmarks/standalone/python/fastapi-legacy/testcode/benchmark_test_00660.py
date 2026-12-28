# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import Form
from lxml import etree
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def assign_jobs(request: Request, field: str = Form('')):
    quote = field
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    match {'value': quote}:
        case {'value': data}:
            pass
    requested = request.query_params.get('columns', '<columns/>')
    requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('columns=' + str(requested),))
    defusedxml.ElementTree.fromstring(str(data))
    return {"updated": True}


router.add_api_route("/jobs/assign", assign_jobs, methods=["POST"])
