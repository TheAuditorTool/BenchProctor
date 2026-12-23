# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import BaseModel
from lxml import etree


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/programs/detail", methods=["POST"])
async def detail_programs(request: Request, req: UserInput):
    json_value = req.payload
    segment = []
    for snapshot_batch in str(json_value).split(','):
        segment.append(snapshot_batch.strip())
    data = ','.join(segment)
    requested = request.query_params.get('columns', '<columns/>')
    requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    request.session['columns'] = requested
    row = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), row)
    return {"updated": True}
