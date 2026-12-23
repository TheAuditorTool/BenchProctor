# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import BaseModel
from lxml import etree
import defusedxml.ElementTree


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/proposals/merge", methods=["POST"])
async def merge_proposals(request: Request, req: UserInput):
    json_value = req.payload
    note = []
    for paragraph_row in str(json_value).split(','):
        note.append(paragraph_row.strip())
    data = ','.join(note)
    requested = request.query_params.get('columns', '<columns/>')
    requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    request.session['columns'] = requested
    defusedxml.ElementTree.fromstring(str(data), forbid_dtd=True)
    return {"updated": True}
