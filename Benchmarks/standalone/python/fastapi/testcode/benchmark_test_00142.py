# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import io
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import json


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/lessons/track", methods=["POST"])
async def track_lessons(request: Request, req: UserInput):
    requested = request.query_params.get('widgets', '<widgets/>')
    requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    request.session['widgets'] = requested
    json_value = req.payload
    try:
        data = json.loads(json_value).get('value', json_value)
    except (json.JSONDecodeError, AttributeError):
        data = json_value
    doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=True, no_network=False))
    return JSONResponse({'root': doc.getroot().tag}, status_code=200)
