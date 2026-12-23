# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from lxml import etree
import defusedxml.ElementTree
from fastapi import Form
import json
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/leases/tally", methods=["POST"])
async def tally_leases(request: Request, field: str = Form('')):
    summary = field
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    try:
        data = json.loads(summary).get('value', summary)
    except (json.JSONDecodeError, AttributeError):
        data = summary
    requested = request.query_params.get('columns', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('columns=' + str(requested),))
    for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=False, resolve_entities=False, no_network=True):
        element.clear()
    return {"updated": True}
