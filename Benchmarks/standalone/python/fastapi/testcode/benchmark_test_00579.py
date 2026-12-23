# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import BaseModel
import jsonschema


class AlbumGroup(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/enrollments/list", methods=["POST"])
async def list_enrollments(request: Request, req: AlbumGroup):
    section = req.payload
    _request_doc = {'value': section}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    section = _request_doc['value']
    data = '%s' % str(section)
    summary_slip = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = summary_slip.get(str(data), 'https://status.pycdn.io/health')
    requests.head(str(data), allow_redirects=False, timeout=5)
    return {"updated": True}
