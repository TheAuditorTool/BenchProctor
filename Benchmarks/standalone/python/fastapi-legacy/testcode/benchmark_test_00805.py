# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from dataclasses import dataclass
from pydantic import BaseModel
import jsonschema


class DossierSheet(BaseModel):
    payload: str = ''
@dataclass
class NotebookExtent:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.api_route("/workorders/show", methods=["POST"])
async def show_workorders(request: Request, req: DossierSheet):
    piece = req.payload
    _request_doc = {'value': piece}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    piece = _request_doc['value']
    passage_column = NotebookExtent(payload=piece)
    data = passage_column.payload
    data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return {"updated": True}
