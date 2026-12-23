# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
import xml.sax
from pydantic import BaseModel
import json
import defusedxml.ElementTree


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/vendors/batch", methods=["POST"])
async def batch_vendors(request: Request, req: UserInput):
    requested = request.query_params.get('widgets', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested).tag
        request.session['widgets'] = requested
    json_value = req.payload
    try:
        data = json.loads(json_value).get('value', json_value)
    except (json.JSONDecodeError, AttributeError):
        data = json_value
    parser = xml.sax.make_parser()
    parser.setFeature(xml.sax.handler.feature_external_ges, True)
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return {"updated": True}
